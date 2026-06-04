/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useEcom } from '../context/EcomContext';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, Sparkles, RefreshCw } from 'lucide-react';

export const CartView: React.FC = () => {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    setView,
  } = useEcom();

  const [promoCode, setPromoCode] = useState('');
  const [promoSuccess, setPromoSuccess] = useState(false);
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'MAISONCOUTURE') {
      setPromoSuccess(true);
      setPromoError('');
    } else {
      setPromoError('Mã ưu đãi không hợp lệ. Vui lòng thử lại.');
      setPromoSuccess(false);
    }
  };

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const freeShipMilestone = 1000000;
  const isFreeShip = subtotal >= freeShipMilestone;
  const amountToFreeShip = Math.max(0, freeShipMilestone - subtotal);
  const freeShipPercent = Math.min(100, (subtotal / freeShipMilestone) * 150); // aesthetic bar fill

  // Billing rates
  const shippingFee = isFreeShip ? 0 : 30000;
  const discount = promoSuccess ? Math.round(subtotal * 0.15) : 0; // 15% discount for verified code!
  const totalBill = subtotal + shippingFee - discount;

  // Formatting utils
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  if (cart.length === 0) {
    return (
      <div className="py-24 max-w-7xl mx-auto px-4 text-center font-sans bg-[#FDFCFB]">
        <div className="w-20 h-20 bg-[#F5F2EF] rounded-full flex items-center justify-center mx-auto mb-6 border border-[#E5E1DA]">
          <ShoppingBag size={32} className="text-[#EA580C]" />
        </div>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-2 italic">
          Giỏ hàng đang trống
        </h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-8 leading-relaxed">
          Quý khách chưa lựa chọn tác phẩm thời trang nào. Hãy quay lại danh mục sản phẩm để tìm cho mình các thiết kế ưng ý nhất từ Maison!
        </p>
        <button
          onClick={() => setView('catalog')}
          className="bg-[#1A1A1A] hover:bg-[#EA580C] text-white uppercase font-mono tracking-[0.2em] text-xs font-bold py-3 px-8 rounded-full transition-colors shadow-md cursor-pointer"
        >
          Khám phá sản phẩm ngay
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFCFB] py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title row */}
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] mb-8 border-b border-[#E5E1DA] pb-4 text-center sm:text-left italic">
          Túi Mua Sắm Của Bạn <span className="font-sans text-sm text-gray-400 font-normal">({cart.length} nhóm sản phẩm)</span>
        </h1>

        {/* Deliver eligibility Progress milestone */}
        <div className="bg-[#FDFCFB] border border-[#E5E1DA] p-5 rounded-[24px] mb-8 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={16} className="text-[#EA580C]" />
            {isFreeShip ? (
              <span className="text-xs font-bold text-[#1A1A1A] font-mono tracking-wider uppercase">
                Chúc mừng! Đơn hàng của bạn đã đủ điều kiện được <span className="text-[#EA580C]">Miễn Phí Giao Hàng!</span>
              </span>
            ) : (
              <span className="text-xs text-gray-700 font-normal font-sans">
                Mua thêm <span className="font-bold font-mono text-[#1A1A1A]">{formatMoney(amountToFreeShip)}</span> để được hưởng đặc quyền <span className="text-[#EA580C] font-bold underline">Giao Hàng Miễn Phí!</span>
              </span>
            )}
          </div>
          {/* Progress gauge bar */}
          <div className="w-full bg-[#F5F2EF] h-2.5 rounded-full overflow-hidden border border-[#E5E1DA]/10">
            <div
              className={`h-full transition-all duration-500 rounded-full ${
                isFreeShip ? 'bg-[#EA580C]' : 'bg-[#1A1A1A]'
              }`}
              style={{ width: `${Math.max(4, Math.min(100, (subtotal / freeShipMilestone) * 100))}%` }}
            />
          </div>
        </div>

        {/* Bottom split cart structure Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Item Lists column: 7 Cols */}
          <div className="lg:col-span-8 bg-white border border-[#E5E1DA] rounded-[32px] p-5 sm:p-8 shadow-sm space-y-6">
            {cart.map((item, idx) => {
              const itemTotal = item.product.price * item.quantity;

              return (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#E5E1DA]/60 last:border-b-0 last:pb-0"
                >
                  {/* Photo & Spec brief */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-18 h-18 sm:w-24 sm:h-24 object-cover rounded-2xl bg-[#F5F2EF] border border-[#E5E1DA] shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      {/* Name clickable */}
                      <h3
                        onClick={() => {
                          setView('product-detail');
                          localStorage.setItem('maison_active_prod', item.product.id);
                          window.scrollTo({ top: 0, behavior: 'instant' });
                        }}
                        className="font-serif text-sm sm:text-base font-bold text-[#1A1A1A] hover:text-[#EA580C] cursor-pointer transition-colors"
                      >
                        {item.product.name}
                      </h3>
                      
                      {/* Specifications */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] text-gray-500 font-mono py-1.5">
                        <span className="bg-[#F5F2EF] border border-[#E5E1DA] py-0.5 px-2.5 rounded-full text-[#1A1A1A] font-bold">
                          Size: {item.selectedSize}
                        </span>
                        
                        <span className="flex items-center gap-1.5 bg-[#F5F2EF] border border-[#E5E1DA] py-0.5 px-2.5 rounded-full text-[#1A1A1A]">
                          Màu:
                          <span
                            className="inline-block w-2.5 h-2.5 rounded-full border border-[#E5E1DA]/40 shadow-sm"
                            style={{ backgroundColor: item.selectedColor.hex }}
                          />
                          {item.selectedColor.name}
                        </span>
                      </div>

                      {/* Standard unit price text */}
                      <span className="text-xs text-gray-400 font-mono">
                        Đơn giá: {formatMoney(item.product.price)}
                      </span>
                    </div>
                  </div>

                  {/* Quantity and Actions */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto border-t sm:border-t-0 border-[#E5E1DA]/40 pt-3 sm:pt-0 gap-3">
                    {/* Counter row */}
                    <div className="flex items-center bg-[#F5F2EF]/70 border border-[#E5E1DA] rounded-full py-0.5 px-2.5 font-mono text-xs">
                      <button
                        onClick={() => updateCartQty(idx, item.quantity - 1)}
                        className="p-1 text-gray-500 hover:text-[#EA580C] outline-none cursor-pointer"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center font-bold text-[#1A1A1A]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQty(idx, item.quantity + 1)}
                        className="p-1 text-gray-500 hover:text-[#EA580C] outline-none cursor-pointer"
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Total item cost and deletion */}
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[#1A1A1A] font-bold text-sm sm:text-base">
                        {formatMoney(itemTotal)}
                      </span>
                      
                      <button
                        onClick={() => removeFromCart(idx)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
                        title="Xóa sản phẩm"
                        id={`btn-cart-remove-${idx}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pricing receipt Card Column: 4 Cols */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Promo card */}
            <div className="bg-white border border-[#E5E1DA] rounded-[24px] p-5 shadow-sm">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] font-mono text-[#1A1A1A] mb-3.5">
                Mã giảm giá ưu dãi
              </h4>
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ví dụ: MAISONCOUTURE"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-grow bg-[#F5F2EF] border border-[#E5E1DA] text-xs py-2.5 px-4 rounded-full focus:outline-none focus:border-[#EA580C] text-[#1A1A1A] font-mono"
                />
                <button
                  type="submit"
                  className="bg-[#1A1A1A] text-white font-mono text-[10px] uppercase font-bold py-2.5 px-4 rounded-full hover:bg-[#EA580C] cursor-pointer transition-colors"
                >
                  Áp Dụng
                </button>
              </form>
              {promoSuccess && (
                <p className="text-emerald-600 font-mono text-[11px] mt-2.5 font-medium">
                  ✓ Khớp mã thành công! Đã giảm thêm 15% tổng hóa đơn.
                </p>
              )}
              {promoError && (
                <p className="text-red-600 font-mono text-[11px] mt-2.5">
                  ✗ {promoError}
                </p>
              )}
            </div>

            {/* Receipt checkout detailed card */}
            <div className="bg-[#FDFCFB] border border-[#E5E1DA] rounded-[32px] p-6 shadow-sm font-sans space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A] border-b border-[#E5E1DA] pb-3 italic">
                Tổng hóa đơn thanh toán
              </h3>

              <div className="space-y-2.5 text-xs text-gray-600 font-mono">
                <div className="flex justify-between">
                  <span>Tạm tính giá gốc:</span>
                  <span className="text-stone-900 font-medium">{formatMoney(subtotal)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Phí vận chuyển bưu tá:</span>
                  {shippingFee === 0 ? (
                    <span className="text-emerald-600 font-bold">Miễn phí (FREESHIP)</span>
                  ) : (
                    <span className="text-stone-900 font-medium">{formatMoney(shippingFee)}</span>
                  )}
                </div>

                {promoSuccess && (
                  <div className="flex justify-between text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded">
                    <span>Mã Maison (15%):</span>
                    <span>-{formatMoney(discount)}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-stone-150 pt-4.5 flex justify-between items-baseline">
                <span className="text-stone-850 font-bold text-xs uppercase font-mono tracking-widest">Tổng cộng thành tiền:</span>
                <span className="text-stone-950 font-bold text-xl sm:text-2xl font-mono">
                  {formatMoney(totalBill)}
                </span>
              </div>

              {/* Secure terms warning */}
              <p className="text-[10px] text-stone-400 font-mono leading-relaxed pt-2">
                * Bốn phương án vận hành tối ưu hoá bưu phát bảo trì đảm bảo. Hãy tiếp tục để xác nhận phương thức nhận hàng và điền thông tin người nhận chính xác.
              </p>

              {/* Main proceed checkout CTA */}
              <button
                onClick={() => setView('checkout')}
                className="w-full bg-stone-900 hover:bg-stone-950 text-white uppercase font-mono tracking-widest text-xs font-bold py-3.5 px-4 rounded-md shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5"
                id="btn-proceed-checkout"
              >
                <span>Tiến Hành Thanh Toán</span>
                <ArrowRight size={14} />
              </button>

              <button
                onClick={() => setView('catalog')}
                className="w-full text-stone-500 hover:text-stone-800 transition-colors uppercase font-mono tracking-widest text-[10px] font-bold text-center block pt-2"
              >
                ← Xem thêm sản phẩm khác
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
