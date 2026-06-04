/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product } from '../types';
import { useEcom } from '../context/EcomContext';
import { Star, ShoppingCart, ArrowRight, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setView, setSelectedProductId, addToCart, getProductStars } = useEcom();

  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(product.price);

  const formattedOriginalPrice = product.originalPrice
    ? new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
      }).format(product.originalPrice)
    : null;

  const handleInspectProduct = () => {
    setSelectedProductId(product.id);
    setView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Use first size and first color as flawless quick-add defaults
    const defaultSize = product.sizes[0] || 'M';
    const defaultColor = product.colors[0] || { name: 'Mặc định', hex: '#6B7280' };
    addToCart(product, 1, defaultSize, defaultColor);

    // Provide a beautiful temporary alert/notification or elegant visual feedback
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-5 right-5 bg-[#1A1A1A] border border-[#E5E1DA] text-white text-xs px-5 py-4 rounded-full shadow-2xl z-50 flex items-center gap-2 animate-bounce font-sans font-semibold tracking-wider';
    toast.innerHTML = `<span>Đã thêm <b>${product.name}</b> vào giỏ hàng!</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2500);
  };

  // Check discount percentage
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      onClick={handleInspectProduct}
      className="group cursor-pointer bg-white border border-[#E5E1DA] rounded-[24px] overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-[#EA580C] flex flex-col h-full relative"
      id={`prod-card-${product.id}`}
    >
      {/* Badge container absolute labels */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.isFeatured && (
          <span className="bg-[#EA580C] text-white text-[9px] font-mono tracking-widest uppercase py-1 px-3 rounded-full font-bold">
            Nổi Bật
          </span>
        )}
        {discountPercent > 0 && (
          <span className="bg-red-600 text-white text-[9px] font-mono tracking-widest uppercase py-1 px-3 rounded-full font-bold">
            Giảm {discountPercent}%
          </span>
        )}
        {product.stock === 0 ? (
          <span className="bg-gray-400 text-white text-[9px] font-mono tracking-widest uppercase py-1 px-3 rounded-full">
            Hết Hàng
          </span>
        ) : product.stock <= 10 ? (
          <span className="bg-[#EA580C] text-white text-[9px] font-mono tracking-widest uppercase py-1 px-3 rounded-full animate-pulse font-bold">
            Chỉ Còn {product.stock}
          </span>
        ) : null}
      </div>

      {/* Image thumbnail with zoom on hover */}
      <div className="h-64 sm:h-80 w-full overflow-hidden bg-[#F5F2EF] relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        ></img>
        {/* Soft overlay on hover with viewing controls */}
        <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <span className="w-10 h-10 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-[#EA580C] hover:text-white">
            <Eye size={18} />
          </span>
          {product.stock > 0 && (
            <button
              onClick={handleQuickAdd}
              className="w-10 h-10 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 hover:bg-[#1A1A1A] hover:text-white"
              title="Thêm nhanh vào giỏ"
            >
              <ShoppingCart size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 flex flex-col flex-grow bg-white">
        {/* Category & Stars */}
        <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase tracking-widest font-mono mb-1.5">
          <span>{product.categoryVietnamese}</span>
          <div className="flex items-center gap-0.5 text-[#EA580C] font-semibold font-sans">
            <Star size={11} className="fill-current" />
            <span className="text-[11px] text-gray-600">{getProductStars(product)}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-serif text-base font-bold text-[#1A1A1A] group-hover:text-[#EA580C] transition-colors line-clamp-1 mb-2">
          {product.name}
        </h3>

        {/* Short description */}
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-4 flex-grow font-sans">
          {product.shortDescription}
        </p>

        {/* Price list & Actions */}
        <div className="border-t border-[#E5E1DA] pt-3 flex items-center justify-between h-8 mt-auto">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[#1A1A1A] font-bold text-sm sm:text-base font-mono">
              {formattedPrice}
            </span>
            {formattedOriginalPrice && (
              <span className="text-gray-400 text-xs line-through font-mono">
                {formattedOriginalPrice}
              </span>
            )}
          </div>

          {/* Call to action arrow */}
          <span className="text-[#1A1A1A] hover:text-[#EA580C] transition-colors flex items-center gap-1 text-[11px] uppercase font-mono tracking-wider font-bold pl-2">
            <span>Chi tiết</span>
            <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform text-[#EA580C]" />
          </span>
        </div>
      </div>
    </div>
  );
};
