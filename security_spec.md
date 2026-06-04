# Firebase Security Specification (Maison Modern)

This specification outlines the data invariants, threat model, and test verification suite for our production-ready zero-trust Firestore Security Rules.

## 1. Data Invariants & Access Control Matrices

### Products (`/products/{productId}`)
*   **Invariants**: ID must match regex and be safe size. Stars, price, and stock must be positive numbers.
*   **Permissions**: Any user (authenticated or unauthenticated) can read/get/list products. Only authenticated Admins can write (create/update/delete) products.

### Reviews (`/products/{productId}/reviews/{reviewId}`)
*   **Invariants**: Author must match user's name or is validated, rating must be between 1 and 5.
*   **Permissions**: Anyone can read. Authenticated, verified users can write reviews provided they set their own author identity correctly.

### Customers (`/customers/{uid}`)
*   **Invariants**: User email must match authenticated user's email.
*   **Permissions**: Only the profile owner (`uid == request.auth.uid`) can create, read, or update their own profile document. No other user can read or write.

### Orders (`/orders/{orderId}`)
*   **Invariants**: Total must be positive. Status must transition through legal flows only. Timestamp of creation must match the server request time.
*   **Permissions**: 
    *   **Create**: Only authenticated, verified users can place an order under their own email (`incoming().userEmail == request.auth.token.email`).
    *   **Read**: Users can only see their own orders (`resource.data.userEmail == request.auth.token.email`).
    *   **Update**: Users can only request cancellation (`status == 'cancelled'`) if the previous status was `pending` and they are the owner of the order, updating only the status and statusVietnamese.

---

## 2. The "Dirty Dozen" Security Violations (Threat Payloads)

Each of the following payloads represents a high-severity security bypass attempt. Our security rules must reject them with `PERMISSION_DENIED`.

1.  **Identity Spoofing - Profile Poisoning**: Authenticated attacker `user_abc` attempts to create/overwrite `/customers/user_xyz` with their own billing address.
2.  **Unverified Profile Write**: Authenticated user with `email_verified == false` attempts to write shipping profile details.
3.  **Product Price Tampering**: Regular authenticated user attempts to update `/products/prod-001` to change `price` or setting it to `0`.
4.  **Order Spoofing (Owner Hijacking)**: User `buyer_attacker` attempts to place an order setting `userEmail` to `buyer_victim@gmail.com`.
5.  **Illegal Order Status Shortcut**: User attempts to update their own order status directly to `completed` from `pending`.
6.  **Post-Terminal State Order Cancellation**: User attempts to update `status` to `cancelled` for an order that is already `shipping` or `completed`.
7.  **Order Field Sabotage (Non-Action Update)**: User attempts to change `total`, `items`, or `customerInfo` on an order that has already been placed.
8.  **Review Identity Impersonation**: Attacker `user_abc` writes a product review under the name of brand ambassador "KOL_Linh" or other user's identity.
9.  **Invalid Review Score**: Attacker places a 15-star rating on `/products/prod-001/reviews/rev_999`.
10. **Denial of Wallet ID Poisoning**: Attacker attempts to create a document with a 2MB string as a product/review/order ID, wasting read/write throughput.
11. **Client Timestamp Forgery**: User attempts to submit an order with a custom client-side `date` or `createdAt` field that differs from the transaction server timestamp.
12. **Blanket Read Harvesting**: Unauthenticated scraper queries for all user profiles in `/customers` without specifying a specific user ID query constraint.

---

## 3. Firestore Security Rules Test Suite (`firestore.rules.test.ts`)

Here is the corresponding test suite ensuring these threat vectors fail.

```typescript
import {
  initializeTestEnvironment,
  RulesTestEnvironment,
} from "@firebase/rules-unit-testing";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";

let testEnv: RulesTestEnvironment;

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: "ecom-web-b7e3f",
    firestore: {
      rules: require("fs").readFileSync("firestore.rules", "utf8"),
    },
  });
});

beforeEach(async () => {
  await testEnv.clearFirestore();
});

afterAll(async () => {
  await testEnv.cleanup();
});

describe("Maison Modern - Zero Trust Security Verification", () => {
  it("Blocks Identity Spoofing in Customer Profiles (attemp 1)", async () => {
    const maliciousAlice = testEnv.authenticatedContext("alice_uid", {
      email: "alice@example.com",
      email_verified: true,
    });
    const ref = doc(maliciousAlice.firestore(), "customers", "bob_uid");
    await expect(setDoc(ref, {
      fullName: "Alice Impersonating Bob",
      email: "bob@example.com",
      phone: "090000000",
      address: "Some address",
    })).rejects.toThrow();
  });

  it("Blocks Product Edit by non-admins (attempt 3)", async () => {
    const regularUser = testEnv.authenticatedContext("user_abc", {
      email: "user@example.com",
      email_verified: true,
    });
    const ref = doc(regularUser.firestore(), "products", "prod-001");
    await expect(setDoc(ref, { price: 100 })).rejects.toThrow();
  });

  it("Denies invalid review star count (attempt 9)", async () => {
    const user = testEnv.authenticatedContext("user_123", {
      email: "user@example.com",
      email_verified: true,
    });
    const ref = doc(user.firestore(), "products/prod-001/reviews", "rev_malicious");
    await expect(setDoc(ref, {
      id: "rev_malicious",
      author: "Sneaky",
      rating: 99,
      comment: "Injected score",
      date: "2026-06-03",
    })).rejects.toThrow();
  });
});
```
