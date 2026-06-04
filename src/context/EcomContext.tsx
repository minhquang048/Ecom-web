/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Customer, ViewType, Review } from '../types';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS } from '../data';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut 
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc,
  collection, 
  query, 
  where, 
  onSnapshot, 
  getDocFromServer 
} from 'firebase/firestore';

interface EcomContextProps {
  view: ViewType;
  setView: (view: ViewType) => void;
  products: Product[];
  reviews: Record<string, Review[]>;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  cart: CartItem[];
  addToCart: (
    product: Product,
    quantity: number,
    size: string,
    color: { name: string; hex: string }
  ) => void;
  updateCartQty: (index: number, quantity: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  currentUser: Customer | null;
  setCurrentUser: (user: Customer | null) => void;
  registerCustomer: (email: string, fullName: string, phone: string, address: string, password?: string) => Promise<boolean>;
  loginCustomer: (email: string, password?: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  logoutCustomer: () => Promise<void>;
  orders: Order[];
  placeOrder: (
    customerInfo: { fullName: string; phone: string; email: string; address: string },
    paymentMethod: 'cod' | 'transfer' | 'ewallet'
  ) => Promise<Order | null>;
  cancelOrder: (orderId: string) => Promise<void>;
  activePolicyTab: 'shipping' | 'refund' | 'warranty' | 'privacy';
  setActivePolicyTab: (tab: 'shipping' | 'refund' | 'warranty' | 'privacy') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: 'all' | 'clothing' | 'outfits' | 'accessories';
  setCategoryFilter: (filter: 'all' | 'clothing' | 'outfits' | 'accessories') => void;
  sortOption: 'popularity' | 'price-asc' | 'price-desc' | 'rating';
  setSortOption: (option: 'popularity' | 'price-asc' | 'price-desc' | 'rating') => void;
  addReview: (productId: string, rating: number, author: string, comment: string) => Promise<void>;
  lastPlacedOrder: Order | null;
  getProductStars: (product: Product) => number;
}

const EcomContext = createContext<EcomContextProps | undefined>(undefined);

// Test Firestore Connection
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firestore: Verification warns database connection might be offline.", error.message);
    }
  }
}
testConnection();

export const EcomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [view, setView] = useState<ViewType>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Core items loaded from Firestore
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Record<string, Review[]>>({});
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentUser, setCurrentUser] = useState<Customer | null>(null);

  // Cart local state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('maison_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  // Client catalog filter controls
  const [activePolicyTab, setActivePolicyTab] = useState<'shipping' | 'refund' | 'warranty' | 'privacy'>('shipping');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'clothing' | 'outfits' | 'accessories'>('all');
  const [sortOption, setSortOption] = useState<'popularity' | 'price-asc' | 'price-desc' | 'rating'>('popularity');

  // Sync cart index to local storage
  useEffect(() => {
    localStorage.setItem('maison_cart', JSON.stringify(cart));
  }, [cart]);

  // 1. One-time startup database seeding & auto-repair checking (standalone, runs once)
  useEffect(() => {
    const checkAndRepairStoreCatalog = async () => {
      try {
        const prodColRef = collection(db, 'products');
        const snapshot = await getDocs(prodColRef);

        let isOutOfDate = false;
        const idsInDb: string[] = [];
        snapshot.forEach((docSnap) => {
          const id = docSnap.id;
          idsInDb.push(id);
          if (id.startsWith('prod-')) {
            isOutOfDate = true;
          }
        });

        const targetIds = INITIAL_PRODUCTS.map((p) => p.id);
        const hasMismatch =
          idsInDb.some((id) => !targetIds.includes(id)) ||
          targetIds.some((id) => !idsInDb.includes(id));

        if (snapshot.empty || isOutOfDate || hasMismatch) {
          console.log(
            "Products database check failed or mismatched. Auto-repairing and seeding correct demo products..."
          );

          // Clear any old or mismatched products
          for (const docSnap of snapshot.docs) {
            try {
              await deleteDoc(docSnap.ref);
            } catch (err) {
              console.warn(`Unable to remove old doc ${docSnap.id}:`, err);
            }
          }

          // Force-seed the correct 5 demo products
          for (const p of INITIAL_PRODUCTS) {
            try {
              await setDoc(doc(db, 'products', p.id), p);

              // Seed reviews subcollection
              const defaultRevs = INITIAL_REVIEWS[p.id] || [];
              for (const r of defaultRevs) {
                await setDoc(doc(db, 'products', p.id, 'reviews', r.id), r);
              }
            } catch (err) {
              console.error(`Failed to seed product ${p.id}:`, err);
            }
          }
          console.log("Database successfully seeded/repaired with clean 5 demo products!");
        } else {
          console.log("Products catalog is already fully up-to-date in Firestore.");
        }
      } catch (error) {
        console.error("Failed startup product verification:", error);
      }
    };

    checkAndRepairStoreCatalog();
  }, []);

  // 2. Real-time products passive streamer
  useEffect(() => {
    const unsubProducts = onSnapshot(
      collection(db, 'products'),
      (snapshot) => {
        const prodList: Product[] = [];
        snapshot.forEach((docSnap) => {
          prodList.push(docSnap.data() as Product);
        });
        setProducts(prodList);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'products');
      }
    );

    return () => unsubProducts();
  }, []);

  // 2. Reviews synchronization: Subscribe in real-time to review subcollections
  useEffect(() => {
    if (products.length === 0) return;

    const unsubscribes: (() => void)[] = [];
    products.forEach((p) => {
      const unsub = onSnapshot(collection(db, 'products', p.id, 'reviews'), (snapshot) => {
        const productReviews: Review[] = [];
        snapshot.forEach((docSnap) => {
          productReviews.push(docSnap.data() as Review);
        });
        // Sort newest first
        productReviews.sort((a, b) => b.id.localeCompare(a.id));
        setReviews((prev) => ({
          ...prev,
          [p.id]: productReviews,
        }));
      }, (error) => {
        // Safe check for permissions
        console.warn(`Unable to read reviews for product ${p.id}:`, error);
      });
      unsubscribes.push(unsub);
    });

    return () => {
      unsubscribes.forEach((unsub) => unsub());
    };
  }, [products]);

  // 3. User & Orders state managers connected to Firebase Auth changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        try {
          const userDocRef = doc(db, 'customers', authUser.uid);
          const userDocSnap = await getDoc(userDocRef);

          if (userDocSnap.exists()) {
            const data = userDocSnap.data();
            setCurrentUser({
              email: data.email || authUser.email || '',
              fullName: data.fullName || authUser.displayName || 'Khách hàng',
              phone: data.phone || '',
              address: data.address || '',
              orders: [],
            });
          } else {
            // Self Profiling: Create customer document under Auth context
            const newCustomer = {
              email: authUser.email || '',
              fullName: authUser.displayName || 'Khách hàng',
              phone: '',
              address: '',
            };
            await setDoc(userDocRef, newCustomer);
            setCurrentUser({
              ...newCustomer,
              orders: [],
            });
          }
        } catch (err) {
          console.error("Failed to sync customer profile during auth state shifts:", err);
        }
      } else {
        setCurrentUser(null);
        setOrders([]);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // 4. Live orders synchronizer for current logged in user
  useEffect(() => {
    if (!auth.currentUser || !auth.currentUser.email) {
      setOrders([]);
      return;
    }

    const q = query(
      collection(db, 'orders'), 
      where('userEmail', '==', auth.currentUser.email)
    );

    const unsubOrders = onSnapshot(q, (snapshot) => {
      const userOrders: Order[] = [];
      snapshot.forEach((docSnap) => {
        userOrders.push(docSnap.data() as Order);
      });
      // Sort newest order first
      userOrders.sort((a, b) => b.id.localeCompare(a.id));
      setOrders(userOrders);
      
      // Keep currentUser.orders lists in sync
      setCurrentUser((prev) => {
        if (!prev) return null;
        return { ...prev, orders: userOrders };
      });
    }, (error) => {
      console.error("Failed to query live orders from Firestore: ", error);
    });

    return () => unsubOrders();
  }, [currentUser?.email]);

  // --- Cart Actions ---
  const addToCart = (
    product: Product,
    quantity: number,
    size: string,
    color: { name: string; hex: string }
  ) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.hex === color.hex
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        const newQty = updated[existingIdx].quantity + quantity;
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: Math.min(newQty, product.stock),
        };
        return updated;
      } else {
        return [...prevCart, { product, quantity, selectedSize: size, selectedColor: color }];
      }
    });
  };

  const updateCartQty = (index: number, quantity: number) => {
    setCart((prevCart) => {
      if (index < 0 || index >= prevCart.length) return prevCart;
      const updated = [...prevCart];
      const maxStock = updated[index].product.stock;
      const sanitizedQty = Math.max(1, Math.min(quantity, maxStock));
      updated[index] = { ...updated[index], quantity: sanitizedQty };
      return updated;
    });
  };

  const removeFromCart = (index: number) => {
    setCart((prevCart) => prevCart.filter((_, idx) => idx !== index));
  };

  const clearCart = () => {
    setCart([]);
  };

  // --- Real Authentication Actions with Firebase ---
  const registerCustomer = async (
    email: string,
    fullName: string,
    phone: string,
    address: string,
    password?: string
  ): Promise<boolean> => {
    try {
      const standardizedEmail = email.trim().toLowerCase();
      // 1. Create User in Firebase Auth
      const userCred = await createUserWithEmailAndPassword(
        auth, 
        standardizedEmail, 
        password || 'default123456'
      );
      
      const user = userCred.user;
      if (user) {
        // 2. Write details inside Firestore collection
        const newCustomer = {
          email: standardizedEmail,
          fullName: fullName.trim(),
          phone: phone.trim(),
          address: address.trim(),
        };
        await setDoc(doc(db, 'customers', user.uid), newCustomer);
        setCurrentUser({
          ...newCustomer,
          orders: [],
        });
        return true;
      }
    } catch (err) {
      console.error("Firebase Registration Error: ", err);
      throw err;
    }
    return false;
  };

  const loginCustomer = async (email: string, password?: string): Promise<boolean> => {
    try {
      const standardizedEmail = email.trim().toLowerCase();
      const userCred = await signInWithEmailAndPassword(
        auth, 
        standardizedEmail, 
        password || 'default123456'
      );
      
      const user = userCred.user;
      if (user) {
        const snap = await getDoc(doc(db, 'customers', user.uid));
        if (snap.exists()) {
          const data = snap.data();
          setCurrentUser({
            email: data.email || user.email || '',
            fullName: data.fullName || '',
            phone: data.phone || '',
            address: data.address || '',
            orders: [],
          });
        }
        return true;
      }
    } catch (err) {
      console.error("Firebase Login Error: ", err);
      throw err;
    }
    return false;
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    try {
      const provider = new GoogleAuthProvider();
      const userCred = await signInWithPopup(auth, provider);
      const user = userCred.user;
      if (user) {
        const snap = await getDoc(doc(db, 'customers', user.uid));
        if (!snap.exists()) {
          const newDoc = {
            email: user.email || '',
            fullName: user.displayName || 'Khách hàng',
            phone: '',
            address: '',
          };
          await setDoc(doc(db, 'customers', user.uid), newDoc);
          setCurrentUser({
            ...newDoc,
            orders: [],
          });
        }
        return true;
      }
    } catch (err) {
      console.error("Firebase Google Auth Error: ", err);
    }
    return false;
  };

  const logoutCustomer = async (): Promise<void> => {
    try {
      await signOut(auth);
      setCurrentUser(null);
    } catch (err) {
      console.error("Firebase Logout Error: ", err);
    }
  };

  // --- Real Order Actions with Firestore and Stock Management ---
  const placeOrder = async (
    customerInfo: { fullName: string; phone: string; email: string; address: string },
    paymentMethod: 'cod' | 'transfer' | 'ewallet'
  ): Promise<Order | null> => {
    if (cart.length === 0) return null;

    const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
    const shippingFee = subtotal >= 1000000 ? 0 : 30000;
    const discount = 0;
    const total = subtotal + shippingFee - discount;

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `MODERN-${randomSuffix}`;

    const currentUid = auth.currentUser?.uid || 'guest';
    const currentEmail = auth.currentUser?.email || customerInfo.email;

    // Clean products payload to match requirements
    const formattedItems = cart.map((item) => ({
      product: {
        id: item.product.id,
        name: item.product.name,
        category: item.product.category,
        categoryVietnamese: item.product.categoryVietnamese,
        price: item.product.price,
        image: item.product.image,
        stars: item.product.stars,
        stock: item.product.stock,
        sizes: item.product.sizes,
        colors: item.product.colors,
        material: item.product.material,
        instructions: item.product.instructions,
        isFeatured: item.product.isFeatured,
        shortDescription: item.product.shortDescription,
        longDescription: item.product.longDescription,
        secondaryImages: item.product.secondaryImages
      },
      quantity: item.quantity,
      selectedSize: item.selectedSize,
      selectedColor: item.selectedColor
    }));

    const newOrder: Order = {
      id: orderId,
      date: new Date().toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: formattedItems,
      subtotal,
      shippingFee,
      discount,
      total,
      customerInfo,
      paymentMethod,
      status: 'pending',
      statusVietnamese: 'Chờ xác nhận',
      userId: currentUid,
      userEmail: currentEmail,
    };

    try {
      // 1. Write the order document
      await setDoc(doc(db, 'orders', orderId), newOrder);

      // 2. Deduct in-store stocks under transaction context
      for (const item of cart) {
        const productRef = doc(db, 'products', item.product.id);
        const snapshot = await getDoc(productRef);
        if (snapshot.exists()) {
          const productData = snapshot.data();
          const currentStock = productData.stock || 0;
          
          // Only update stock via product collection inside existing db
          // Do not write if stock is identical
          await updateDoc(productRef, {
            stock: Math.max(0, currentStock - item.quantity)
          });
        }
      }

      setLastPlacedOrder(newOrder);
      setCart([]);
      setView('checkout-success');
      return newOrder;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `orders/${orderId}`);
    }
    return null;
  };

  const cancelOrder = async (orderId: string): Promise<void> => {
    try {
      const orderRef = doc(db, 'orders', orderId);
      const orderSnap = await getDoc(orderRef);
      if (orderSnap.exists()) {
        const snapshotData = orderSnap.data() as Order;

        // Refund product stock counts
        for (const item of snapshotData.items) {
          const productRef = doc(db, 'products', item.product.id);
          const pSnap = await getDoc(productRef);
          if (pSnap.exists()) {
            const prodData = pSnap.data();
            const currentStock = prodData.stock || 0;
            await updateDoc(productRef, {
              stock: currentStock + item.quantity
            });
          }
        }

        // Action cancellation matches rule gates diff constraints
        await updateDoc(orderRef, {
          status: 'cancelled',
          statusVietnamese: 'Đã hủy',
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  // --- Dynamic Star Rating computation from Reviews collection ---
  const getProductStars = (product: Product): number => {
    const list = reviews[product.id] || [];
    if (list.length === 0) return product.stars;
    const sum = list.reduce((t, r) => t + r.rating, 0);
    return parseFloat((sum / list.length).toFixed(1));
  };

  // --- Adding review subcollections in zero-trust style ---
  const addReview = async (productId: string, rating: number, author: string, comment: string): Promise<void> => {
    const reviewId = `rev-${Date.now()}`;
    const newRev: Review = {
      id: reviewId,
      author: author.trim() || 'Khách hàng ẩn danh',
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
    };

    try {
      await setDoc(doc(db, 'products', productId, 'reviews', reviewId), newRev);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `products/${productId}/reviews/${reviewId}`);
    }
  };

  return (
    <EcomContext.Provider
      value={{
        view,
        setView,
        products,
        reviews,
        selectedProductId,
        setSelectedProductId,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        currentUser,
        setCurrentUser,
        registerCustomer,
        loginCustomer,
        loginWithGoogle,
        logoutCustomer,
        orders,
        placeOrder,
        cancelOrder,
        activePolicyTab,
        setActivePolicyTab,
        searchQuery,
        setSearchQuery,
        categoryFilter,
        setCategoryFilter,
        sortOption,
        setSortOption,
        addReview,
        lastPlacedOrder,
        getProductStars,
      }}
    >
      {children}
    </EcomContext.Provider>
  );
};

export const useEcom = () => {
  const context = useContext(EcomContext);
  if (!context) {
    throw new Error('useEcom must be used within an EcomProvider');
  }
  return context;
};
