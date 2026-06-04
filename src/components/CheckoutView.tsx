/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useEcom } from '../context/EcomContext';
import { CheckCircle, ShieldCheck, Mail, Phone, MapPin, Sparkles, CreditCard, ShoppingBag, Truck, Gift } from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    currentUser,
    placeOrder,
    setView,
    lastPlacedOrder,
  } = useEcom();

  // Form parameters
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [address, setAddress] = useState(currentUser?.address || '');

  // Payment param
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'transfer' | 'ewallet'>('cod');

  // Submit states
  const [errorInput, setErrorInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync details if user logs in on checkout page
  useEffect(() => {
    if (currentUser) {
      setFullName(currentUser.fullName);
      setPhone(currentUser.phone);
      setEmail(currentUser.email);
      setAddress(currentUser.address);
    }
  }, [currentUser]);

  // If we are currently on 'checkout-success' but have no placed order, return home
  const [successOrder, setSuccessOrder] = useState(lastPlacedOrder);

  useEffect(() => {
    if (lastPlacedOrder) {
      setSuccessOrder(lastPlacedOrder);
    }
  }, [lastPlacedOrder]);

  const handleOrderSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorInput('');

    if (cart.length === 0) {
      setErrorInput('Giỏ hàng trống. Không thể khởi tạo đơn hàng.');
      return;
    }

    // Comprehensive client fields sanitization
    if (!fullName.trim() || !phone.trim() || !email.trim() || !address.trim()) {
      setErrorInput('Quý khách vui lòng nhập đầy đủ thông tin gửi bưu kiện.');
      return;
    }

    const telPattern = /^[0-9+ ]{8,12}$/;
    if (!telPattern.test(phone)) {
      setErrorInput('Số điện thoại không hợp lệ. Vui lòng kiểm tra lại (Từ 8 đến 12 số).');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setErrorInput('Địa chỉ Email không đúng định dạng.');
      return;
    }

    setIsSubmitting(true);

    // Simulate clean animation delays
    setTimeout(() => {
      const orderPlacedResult = placeOrder(
        { fullName: fullName.trim(), phone: phone.trim(), email: email.trim(), address: address.trim() },
        paymentMethod
      );
      setIsSubmitting(false);
    }, 1500);
  };

  const formattedMoney = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  // If in Success mode, render the Order placed confirmation screen
  const isOrderSucceeded = lastPlacedOrder || successOrder;
  if (isOrderSucceeded) {
    const o = isOrderSucceeded;
    return (
      <div className="py-16 max-w-3xl mx-auto px-4 font-sans text-center bg-[#FDFCFB]">
        {/* Animated Success ring */}
        <div className="w-20 h-20 bg-[#EA580C]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#EA580C]/30 animate-pulse">
          <CheckCircle size={40} className="text-[#EA580C]" />
        </div>

        <h1 className="font-serif text-2.5xl sm:text-3.5xl font-bold text-[#1A1A1A] mb-2 italic">
          Maison Nhận Đơn Thành Công!
        </h1>
        <p className="text-gray-500 text-xs sm:text-sm font-mono uppercase tracking-widest mb-6">
          Mã vận chuyển bưu tá: <span className="text-[#EA580C] font-extrabold bg-[#F5F2EF] py-1.5 px-4 rounded-full border border-[#E5E1DA] text-sm">{o.id}</span>
        </p>

        {/* Detailed info panel */}
        <div className="bg-white rounded-[32px] border border-[#E5E1DA] p-6 sm:p-8 text-left space-y-6 shadow-md mb-8">
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A1A1A] border-b border-[#E5E1DA] pb-3 italic">
            Tóm tắt chi tiết đơn hàng
          </h3>

          {/* Delivery specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1 bg-[#F5F2EF] p-4 rounded-2xl border border-[#E5E1DA]/40">
              <span className="text-gray-400 font-mono uppercase tracking-wider block text-[10px]">Người nhận hàng</span>
              <p className="font-bold text-[#1A1A1A]">{o.customerInfo.fullName}</p>
              <p className="text-gray-600">{o.customerInfo.phone}</p>
              <p className="text-gray-600 font-mono">{o.customerInfo.email}</p>
            </div>
            <div className="space-y-1 bg-[#F5F2EF] p-4 rounded-2xl border border-[#E5E1DA]/40">
              <span className="text-gray-400 font-mono uppercase tracking-wider block text-[10px]">Địa chỉ bưu kiện</span>
              <p className="text-gray-700 leading-relaxed font-semibold">{o.customerInfo.address}</p>
            </div>
          </div>

          {/* Itemized purchased product lines */}
          <div className="space-y-3 border-t border-b border-[#E5E1DA]/60 py-4 font-sans text-xs">
            {o.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-gray-700">
                <span>
                  <b>{item.quantity}x</b> {item.product.name} ({item.selectedSize} / {item.selectedColor.name})
                </span>
                <span className="font-mono text-[#1A1A1A] font-extrabold">
                  {formattedMoney(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Money totals and payment status */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono">
            <div className="space-y-1 border-r border-transparent sm:border-[#E5E1DA] pr-4">
              <span className="text-gray-400 uppercase tracking-widest block text-[9px]">Phương thức chi trả</span>
              <p className="text-[#1A1A1A] font-bold">
                {o.paymentMethod === 'cod'
                  ? 'Thanh toán COD khi nhận hàng'
                  : o.paymentMethod === 'transfer'
                  ? 'Chuyển khoản Ngân hàng nội địa'
                  : 'Ví điện tử trực tuyến'}
              </p>
              <p className="text-gray-500 text-[10px]">Trạng thái: <span className="text-[#EA580C] font-bold">{o.statusVietnamese}</span></p>
            </div>
            
            <div className="w-full sm:w-auto text-left sm:text-right space-y-1">
              <span className="text-gray-400 uppercase tracking-widest block text-[9px]">Tổng thanh toán</span>
              <p className="text-[#1A1A1A] font-extrabold text-lg sm:text-xl">{formattedMoney(o.total)}</p>
              <p className="text-emerald-600 text-[10px] font-sans">✓ Đã bao gồm phí bưu tá miễn phí</p>
            </div>
          </div>

          {/* Bank transfer instruction showcase card */}
          {o.paymentMethod === 'transfer' && (
            <div className="bg-[#1A1A1A] text-white rounded-[24px] p-5 font-sans border border-gray-800 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#EA580C] font-mono border-b border-gray-800 pb-2">
                <CreditCard size={14} />
                <span>Thực hiện Chuyển khoản thanh toán</span>
              </div>
              <p className="text-gray-300 text-xs leading-relaxed">
                Quý khách vui lòng mở ứng dụng ngân hàng và quét dọn chuyển khoản thanh toán chính xác theo thông tin tài khoản chuyên trách:
              </p>
              <div className="space-y-1.5 text-xs font-mono bg-[#111111] p-3.5 rounded-lg border border-gray-800">
                <p>Ngân hàng: <span className="text-white font-bold font-sans">Techcombank (Ngân hàng Kỹ thương)</span></p>
                <p>Số tài khoản: <span className="text-[#EA580C] font-bold text-sm tracking-widest">19035544778899</span></p>
                <p>Chủ tài khoản: <span className="text-white font-bold font-sans">CÔNG TY TNHH MAISON MODERN</span></p>
                <p>Số tiền: <span className="text-[#EA580C] font-bold font-sans">{formattedMoney(o.total)}</span></p>
                <p>Nội dung CK: <span className="text-white font-bold px-2 py-0.5 bg-gray-800 rounded">{o.id}</span></p>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal font-sans italic">
                * Bưu tá sẽ chuẩn bị đóng hàng ngay sau khi bộ phận kiểm toán đối soát dòng tiền chuyển về thành công.
              </p>
            </div>
          )}
        </div>

        {/* Thank narrative and controls */}
        <p className="text-gray-600 text-sm leading-relaxed mb-8 max-w-xl mx-auto">
          Maison Modern gởi lời tri ân sâu sắc vì quyết định đồng hành của quý khách. Email xác nhận chi tiết bưu gửi đi kèm mã theo dõi hành trình sẽ được gởi đến hộp thư của quý khách sớm nhất.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={() => setView('account')}
            className="w-full sm:w-auto bg-[#1A1A1A] hover:bg-[#EA580C] text-white font-mono text-xs uppercase tracking-widest font-bold py-3.5 px-8 rounded-full transition-shadow shadow hover:shadow-lg cursor-pointer"
          >
            Quản Lý Đơn Hàng Của Bạn
          </button>
          <button
            onClick={() => setView('catalog')}
            className="w-full sm:w-auto bg-[#F5F2EF] hover:bg-[#E5E1DA] text-gray-800 font-mono text-xs uppercase tracking-widest font-bold py-3.5 px-8 rounded-full transition-colors cursor-pointer"
          >
            Quay lại bst sản phẩm
          </button>
        </div>
      </div>
    );
  }

  // --- STANDARD CHECKOUT FORM ---

  // Calculations
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shippingFee = subtotal >= 1000000 ? 0 : 30000;
  const totalBill = subtotal + shippingFee;

  return (
    <div className="bg-[#FDFCFB] py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title logo */}
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] mb-8 border-b border-[#E5E1DA] pb-4 text-center sm:text-left italic">
          Khởi tạo bưu gửi Đơn hàng
        </h1>

        {/* Layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form left Column: 7 Cols */}
          <form onSubmit={handleOrderSubmission} className="lg:col-span-7 space-y-6">
            
            {/* Form Section: Shipping Parameters */}
            <div className="bg-white border border-[#E5E1DA] rounded-[32px] p-5 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#E5E1DA] pb-3 italic">
                <Truck size={18} className="text-[#EA580C]" />
                <span>1. Thông tin giao nhận hàng hóa</span>
              </h2>

              {!currentUser && (
                <div className="bg-[#F5F2EF] border border-[#E5E1DA]/60 p-3.5 rounded-2xl text-xs leading-normal text-gray-600 flex items-center justify-between">
                  <span>Quý khách đã có tài khoản tại Maison?</span>
                  <button
                    type="button"
                    onClick={() => setView('account')}
                    className="text-[#EA580C] font-extrabold hover:underline font-mono uppercase tracking-wider text-[10px]"
                  >
                    Đăng nhập ngay →
                  </button>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                    Họ và Tên người nhận: *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ví dụ: Hoàng Bảo Ngọc"
                    className="w-full bg-[#F5F2EF]/50 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A] font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                      Số điện thoại di động: *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ví dụ: 0901234567"
                      className="w-full bg-[#F5F2EF]/50 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                      Địa chỉ Email cá nhân: *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ví dụ: name@gmail.com"
                      className="w-full bg-[#F5F2EF]/50 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A] font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                    Số nhà, tên đường, Phường/Tỉnh/Thành giao hàng: *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Quý khách vui lòng nhập cụ thể số nhà, tên ngõ, tên phố, quận huyện, tên tỉnh/thành phố để bưu tá giao hàng chính xác bậc nhất."
                    className="w-full bg-[#F5F2EF]/50 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-2xl text-[#1A1A1A] font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Form Section: Payment Methods */}
            <div className="bg-white border border-[#E5E1DA] rounded-[32px] p-5 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#E5E1DA] pb-3 italic">
                <CreditCard size={18} className="text-[#EA580C]" />
                <span>2. Lựa chọn Phương thức Thanh toán</span>
              </h2>

              <div className="grid grid-cols-1 gap-3 font-sans">
                {/* Method Option: COD */}
                <label
                  className={`border rounded-2xl p-4 flex items-start gap-3.5 cursor-pointer transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-[#EA580C] bg-[#F5F2EF]/75 ring-1 ring-[#EA580C]'
                      : 'border-[#E5E1DA] hover:border-[#1A1A1A]/80'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-1 accent-[#EA580C] focus:ring-0 cursor-pointer"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[#1A1A1A] font-mono uppercase tracking-wider">
                      Thanh toán COD khi nhận hàng (Giao tiền tận tay)
                    </span>
                    <span className="block text-[11px] text-gray-500 mt-1 leading-normal">
                      Tiền mặt được thu bởi bưu tá sau khi kiểm tra nhận bưu kiện. Phù hợp nhất cho trải nghiệm đơn giản, an toàn.
                    </span>
                  </div>
                </label>

                {/* Method Option: Bank transfer */}
                <label
                  className={`border rounded-2xl p-4 flex items-start gap-3.5 cursor-pointer transition-all ${
                    paymentMethod === 'transfer'
                      ? 'border-[#EA580C] bg-[#F5F2EF]/75 ring-1 ring-[#EA580C]'
                      : 'border-[#E5E1DA] hover:border-[#1A1A1A]/80'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'transfer'}
                    onChange={() => setPaymentMethod('transfer')}
                    className="mt-1 accent-[#EA580C] focus:ring-0 cursor-pointer"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[#1A1A1A] font-mono uppercase tracking-wider flex items-center gap-1.5">
                      Chuyển khoản Ngân hàng nội địa (Hỗ trợ 24/7)
                    </span>
                    <span className="block text-[11px] text-gray-500 mt-1 leading-normal">
                      Dữ liệu QR Code và hướng dẫn tài khoản công ty bưu chính sẽ được hiển thị ngay khi bưu điện báo đặt hàng thành công.
                    </span>
                  </div>
                </label>

                {/* Method Option: eWallet */}
                <label
                  className={`border rounded-2xl p-4 flex items-start gap-3.5 cursor-pointer transition-all ${
                    paymentMethod === 'ewallet'
                      ? 'border-[#EA580C] bg-[#F5F2EF]/75 ring-1 ring-[#EA580C]'
                      : 'border-[#E5E1DA] hover:border-[#1A1A1A]/80'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'ewallet'}
                    onChange={() => setPaymentMethod('ewallet')}
                    className="mt-1 accent-[#EA580C] focus:ring-0 cursor-pointer"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[#1A1A1A] font-mono uppercase tracking-wider">
                      Ví điện tử trực tuyến (MoMo / ZaloPay / AirPay)
                    </span>
                    <span className="block text-[11px] text-gray-500 mt-1 leading-normal">
                      Cổng liên kết bảo an thẻ tín dụng hoặc ví điện tử nội địa để giao dịch cấp tốc chỉ trong 3 giây.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {errorInput && (
              <p className="text-red-700 font-mono text-xs font-semibold bg-red-50 p-4 rounded-2xl border border-red-200">
                ✗ {errorInput}
              </p>
            )}

            {/* Confirmation CTA button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-[#1A1A1A] text-white uppercase font-mono tracking-[0.2em] text-xs font-bold py-4 px-6 rounded-full shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isSubmitting ? 'opacity-80 cursor-wait bg-gray-700' : 'hover:bg-[#EA580C]'
              }`}
              id="btn-confirm-place-order"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Maison Đang Kết Biên Đơn Hàng...</span>
                </>
              ) : (
                <>
                  <CheckCircle size={15} />
                  <span>Xác Nhận Đặt Hàng & Thanh Toán</span>
                </>
              )}
            </button>
            
          </form>

          {/* Subtotal summaries column: 5 Cols */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Order lines box */}
            <div className="bg-white border border-[#E5E1DA] rounded-[32px] p-5 sm:p-8 shadow-sm space-y-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A1A1A] border-b border-[#E5E1DA]/80 pb-3 flex items-center gap-2 italic">
                <ShoppingBag size={16} className="text-[#EA580C]" />
                <span>Tổng hợp giỏ hàng</span>
              </h3>

              {cart.length === 0 ? (
                <p className="text-gray-450 text-xs font-mono py-2 text-center">Giỏ hàng trống.</p>
              ) : (
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {cart.map((item, index) => {
                    const lineVal = item.product.price * item.quantity;
                    return (
                      <div key={index} className="flex gap-3 py-1 items-center justify-between border-b border-[#E5E1DA]/40 pb-3 last:border-0 last:pb-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-12 object-cover rounded-2xl bg-[#F5F2EF] border shrink-0 border-[#E5E1DA]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-grow min-w-0 pr-2">
                          <h4 className="text-xs font-bold text-stone-800 truncate leading-normal">{item.product.name}</h4>
                          <span className="block text-[10px] text-gray-400 font-mono mt-0.5">
                            Quy cách: {item.selectedSize} / {item.selectedColor.name} • SL: {item.quantity}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#1A1A1A] font-extrabold shrink-0">
                          {formattedMoney(lineVal)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Secure terms warranty */}
              <div className="border-t border-[#E5E1DA]/80 pt-4 space-y-2.5 text-xs font-mono text-gray-650">
                <div className="flex justify-between">
                  <span>Tạm tính hàng hoá:</span>
                  <span className="text-[#1A1A1A] font-semibold">{formattedMoney(subtotal)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Phí vận chuyển giao hàng:</span>
                  {shippingFee === 0 ? (
                    <span className="text-emerald-600 font-bold">Miễn phí (FREESHIP)</span>
                  ) : (
                    <span className="text-[#1A1A1A] font-semibold">{formattedMoney(shippingFee)}</span>
                  )}
                </div>

                <div className="flex justify-between border-t border-[#E5E1DA] pt-3 text-[#1A1A1A] font-extrabold font-serif italic text-sm">
                  <span className="uppercase tracking-wide">Tổng thanh toán đơn:</span>
                  <span className="text-[#EA580C] font-mono text-lg font-extrabold">{formattedMoney(totalBill)}</span>
                </div>
              </div>
            </div>

            {/* Secure payment shield */}
            <div className="bg-[#F5F2EF]/70 border border-[#E5E1DA] p-5 rounded-[24px] flex gap-3.5 items-start">
              <ShieldCheck size={28} className="text-[#EA580C] mt-0.5 shrink-0" />
              <div>
                <h4 className="text-[11px] uppercase tracking-wider font-mono font-bold text-[#1A1A1A] mb-1">Maison Bảo Mật Kép</h4>
                <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                  Hệ thống rà soát an toàn bưu chính đạt tiêu chuẩn mã hoá SSL 256-bit cao cấp. Quyền lợi người nhận được tôn trọng tối cao trong mọi tình huống tranh chấp.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
