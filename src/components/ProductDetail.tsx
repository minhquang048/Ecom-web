/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useEcom } from '../context/EcomContext';
import { Star, ShieldAlert, ChevronRight, ShoppingBag, CreditCard, Sparkles, Plus, Minus, ArrowLeft, MessageSquare } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const {
    selectedProductId,
    setSelectedProductId,
    products,
    reviews,
    addToCart,
    setView,
    addReview,
    getProductStars,
  } = useEcom();

  // Find targeted product
  const product = products.find((p) => p.id === selectedProductId) || products[0];

  // Gallery active image
  const [activeImg, setActiveImg] = useState(product.image);

  // Specifications
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || { name: 'Mặc định', hex: '#6B7280' });
  const [qty, setQty] = useState(1);

  // Tabs
  const [activeTab, setActiveTab] = useState<'desc' | 'materials' | 'reviews'>('desc');

  // Review submission state
  const [revAuthor, setRevAuthor] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revError, setRevError] = useState('');
  const [revSuccess, setRevSuccess] = useState(false);

  // Sync image and options when product selection shifts
  useEffect(() => {
    if (product) {
      setActiveImg(product.image);
      setSelectedSize(product.sizes[0] || 'M');
      setSelectedColor(product.colors[0] || { name: 'Mặc định', hex: '#6B7280' });
      setQty(1);
      setActiveTab('desc');
      setRevSuccess(false);
      setRevError('');
    }
  }, [selectedProductId, product]);

  if (!product) {
    return (
      <div className="py-24 max-w-7xl mx-auto px-4 text-center font-sans">
        <p className="text-stone-500 mb-4">Không tìm thấy sản phẩm yêu cầu.</p>
        <button onClick={() => setView('catalog')} className="bg-stone-900 text-white py-2 px-6 rounded-md">
          Quay lại danh mục
        </button>
      </div>
    );
  }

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

  const handleQtyChange = (val: number) => {
    const updated = qty + val;
    if (updated >= 1 && updated <= product.stock) {
      setQty(updated);
    }
  };

  const handleAddToCart = () => {
    if (product.stock === 0) return;
    addToCart(product, qty, selectedSize, selectedColor);

    // Show beautiful floating alert
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-5 right-5 bg-stone-900 border border-stone-800 text-white text-xs px-4 py-3 rounded-md shadow-2xl z-50 flex flex-col gap-1.5 animate-bounce font-sans';
    notification.innerHTML = `<span>Đã thêm <b>${qty}x ${product.name}</b> (${selectedSize} / ${selectedColor.name})</span><a href="#" class="text-stone-300 underline font-semibold text-[10px] uppercase tracking-wider">Xem giỏ hàng →</a>`;
    
    // Clicking the notification opens the cart
    notification.addEventListener('click', (e) => {
      e.preventDefault();
      setView('cart');
      notification.remove();
    });

    document.body.appendChild(notification);
    setTimeout(() => {
      notification.remove();
    }, 3500);
  };

  const handleBuyNow = () => {
    if (product.stock === 0) return;
    addToCart(product, qty, selectedSize, selectedColor);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim()) {
      setRevError('Vui lòng điền đầy đủ họ tên và nội dung đánh giá.');
      return;
    }

    addReview(product.id, revRating, revAuthor, revComment);
    setRevAuthor('');
    setRevComment('');
    setRevRating(5);
    setRevError('');
    setRevSuccess(true);
    setTimeout(() => setRevSuccess(false), 4000);
  };

  // Filter associated products (remaining ones)
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  // Reviews list
  const productReviews = reviews[product.id] || [];

  return (
    <div className="bg-[#FDFCFB] py-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb row */}
        <nav className="flex items-center space-x-2 text-gray-500 text-xs font-mono uppercase tracking-widest mb-8">
          <button onClick={() => setView('home')} className="hover:text-[#EA580C] cursor-pointer">
            Trang chủ
          </button>
          <ChevronRight size={12} />
          <button onClick={() => setView('catalog')} className="hover:text-[#EA580C] cursor-pointer">
            {product.categoryVietnamese}
          </button>
          <ChevronRight size={12} />
          <span className="text-[#1A1A1A] font-medium truncate max-w-[150px] sm:max-w-[300px]">
            {product.name}
          </span>
        </nav>

        {/* Action back button */}
        <button
          onClick={() => setView('catalog')}
          className="flex items-center gap-1.5 text-xs uppercase font-mono tracking-wider font-bold text-[#1A1A1A] hover:text-[#EA580C] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Quay lại danh mục</span>
        </button>

        {/* Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-[#FDFCFB] rounded-[40px] border border-[#E5E1DA] p-5 sm:p-10 shadow-sm">
          
          {/* Gallery Sidebar Column: 5 Cols */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Primary Display */}
            <div className="h-[350px] sm:h-[500px] w-full rounded-[30px] overflow-hidden bg-[#F2EDE9] border border-[#E5E1DA] relative group">
              <img
                src={activeImg}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Scale metadata label */}
              <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md py-1.5 px-4 rounded-full text-[9px] font-mono tracking-widest uppercase text-[#1A1A1A] border border-[#E5E1DA] font-bold">
                ÉLÉGANCE
              </div>
            </div>

            {/* Thumbnail Pickers */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setActiveImg(product.image)}
                className={`h-24 sm:h-28 rounded-2xl overflow-hidden border bg-[#F5F2EF] cursor-pointer transition-all ${
                  activeImg === product.image ? 'border-[#EA580C] ring-2 ring-[#EA580C]' : 'border-[#E5E1DA]'
                }`}
              >
                <img src={product.image} alt="Main" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
              {product.secondaryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(img)}
                  className={`h-24 sm:h-28 rounded-2xl overflow-hidden border bg-[#F5F2EF] cursor-pointer transition-all ${
                    activeImg === img ? 'border-[#EA580C] ring-2 ring-[#EA580C]' : 'border-[#E5E1DA]'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Configuration Column: 7 Cols */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Badges / Rating */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-white bg-[#EA580C] py-1 px-3 rounded-full">
                  {product.categoryVietnamese}
                </span>
                
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <div className="flex items-center gap-0.5 text-[#EA580C]">
                    <Star size={14} className="fill-current" />
                    <Star size={14} className="fill-current" />
                    <Star size={14} className="fill-current" />
                    <Star size={14} className="fill-current" />
                    <Star size={14} className="fill-current" />
                  </div>
                  <span className="font-extrabold text-[#1A1A1A]">{getProductStars(product)} / 5</span>
                  <span className="text-gray-400 font-mono">({productReviews.length} đánh giá)</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-serif text-2xl sm:text-3.5xl font-bold text-[#1A1A1A] leading-tight mb-4 italic">
                {product.name}
              </h1>

              {/* Price list */}
              <div className="flex items-baseline gap-4 mb-6 pt-2 border-b border-[#E5E1DA] pb-4">
                <span className="text-[#1A1A1A] font-bold text-2xl sm:text-3xl font-mono">
                  {formattedPrice}
                </span>
                {formattedOriginalPrice && (
                  <span className="text-gray-400 text-base line-through font-mono">
                    {formattedOriginalPrice}
                  </span>
                )}
                {product.stock > 0 ? (
                  <span className="ml-auto text-xs font-semibold text-[#EA580C] bg-[#EA580C]/10 py-1 px-3.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#EA580C] rounded-full inline-block" />
                    Còn hàng • {product.stock} sản phẩm
                  </span>
                ) : (
                  <span className="ml-auto text-xs font-semibold text-gray-500 bg-gray-100 py-1 px-3.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full inline-block" />
                    Hết hàng
                  </span>
                )}
              </div>

              {/* Intro Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 font-sans">
                {product.shortDescription}
              </p>

              {/* SIZE Selection */}
              {product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-widest font-mono font-bold text-[#1A1A1A]">
                      Chọn Kích thước (Size):
                    </span>
                    <span className="text-xs text-gray-400 underline cursor-pointer hover:text-[#EA580C]">Bảng kích thước</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`min-w-12 h-10 border text-xs font-mono tracking-widest font-bold uppercase rounded-full transition-all cursor-pointer ${
                          selectedSize === sz
                            ? 'border-[#EA580C] bg-[#EA580C] text-white shadow-md'
                            : 'border-[#E5E1DA] hover:border-[#1A1A1A] text-gray-700'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* COLORS Swatches Selection */}
              <div className="mb-6">
                <span className="block text-xs uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-2">
                  Tông màu sắc: <span className="font-normal text-gray-500 text-xs font-sans">({selectedColor.name})</span>
                </span>
                <div className="flex items-center space-x-3.5">
                  {product.colors.map((col) => (
                    <button
                      key={col.hex}
                      onClick={() => setSelectedColor(col)}
                      className={`w-8 h-8 rounded-full border border-[#E5E1DA] relative flex items-center justify-center transition-transform hover:scale-110 focus:outline-none cursor-pointer ${
                        selectedColor.hex === col.hex ? 'ring-2 ring-[#EA580C] ring-offset-2' : ''
                      }`}
                      style={{ backgroundColor: col.hex }}
                      title={col.name}
                    >
                      {selectedColor.hex === col.hex && (
                        <span className="w-2 h-2 rounded-full bg-white mix-blend-difference" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* QUANTITY Selector */}
              {product.stock > 0 && (
                <div className="mb-8 flex items-center gap-4">
                  <span className="text-xs uppercase tracking-widest font-mono font-bold text-[#1A1A1A]">
                    Số lượng mua:
                  </span>
                  <div className="flex items-center bg-[#F5F2EF]/80 border border-[#E5E1DA] rounded-full py-1 px-3.5 font-mono">
                    <button
                      type="button"
                      onClick={() => handleQtyChange(-1)}
                      className="p-1 text-gray-600 hover:text-[#EA580C] focus:outline-none cursor-pointer"
                      disabled={qty <= 1}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center font-bold text-[#1A1A1A] text-sm">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQtyChange(1)}
                      className="p-1 text-gray-600 hover:text-[#EA580C] focus:outline-none cursor-pointer"
                      disabled={qty >= product.stock}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* ACTION TRIGGERS */}
            <div className="space-y-3 pt-4 border-t border-[#E5E1DA]">
              {product.stock > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    onClick={handleAddToCart}
                    className="w-full flex items-center justify-center gap-2 bg-[#F5F2EF] hover:bg-[#E5E1DA] text-[#1A1A1A] border border-[#E5E1DA] py-3 rounded-full transition-all text-xs uppercase tracking-widest font-mono font-bold cursor-pointer"
                  >
                    <ShoppingBag size={15} />
                    <span>Thêm Vào Giỏ Hàng</span>
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="w-full flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#EA580C] text-white py-3 rounded-full shadow-md hover:shadow-lg transition-all text-xs uppercase tracking-widest font-mono font-bold cursor-pointer"
                  >
                    <CreditCard size={15} />
                    <span>Mua Ngay Lập Tức</span>
                  </button>
                </div>
              ) : (
                <button
                  disabled
                  className="w-full flex items-center justify-center gap-2 bg-[#F5F2EF] text-gray-400 font-medium py-3.5 rounded-full text-xs uppercase tracking-widest font-mono cursor-not-allowed"
                >
                  <ShieldAlert size={16} />
                  <span>Sản phẩm tạm thời Hết hàng</span>
                </button>
              )}
              
              {/* Premium quality secure symbols */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-[10px] text-gray-400 font-mono py-2">
                <span className="flex items-center gap-1">• Cam kết cao cấp 100%</span>
                <span className="flex items-center gap-1">• Đổi trả 7 ngày tận nhà</span>
                <span className="flex items-center gap-1">• Giao hoả tốc bảo an</span>
              </div>
            </div>

          </div>
        </div>

        {/* Tab Accordions Panel (Materials vs Description vs Reviews) */}
        <div className="mt-12 bg-white rounded-[32px] border border-[#E5E1DA] p-6 sm:p-10">
          {/* Navigation Tab titles */}
          <div className="flex border-b border-[#E5E1DA] mb-6 gap-6 sm:gap-10 font-sans font-bold text-xs uppercase tracking-widest text-gray-400">
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-3 border-b-2 hover:text-[#EA580C] transition-colors cursor-pointer ${
                activeTab === 'desc' ? 'border-[#EA580C] text-[#EA580C]' : 'border-transparent'
              }`}
            >
              Xem chi tiết tác phẩm
            </button>
            <button
              onClick={() => setActiveTab('materials')}
              className={`pb-3 border-b-2 hover:text-[#EA580C] transition-colors cursor-pointer ${
                activeTab === 'materials' ? 'border-[#EA580C] text-[#EA580C]' : 'border-transparent'
              }`}
            >
              Chất liệu & Bảo quản
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 border-b-2 hover:text-stone-900 transition-colors ${
                activeTab === 'reviews' ? 'border-stone-950 text-stone-950' : 'border-transparent'
              }`}
            >
              Ý kiến khách hàng ({productReviews.length})
            </button>
          </div>

          {/* Active Tab contents */}
          <div className="text-sm text-stone-600 leading-relaxed">
            {activeTab === 'desc' && (
              <div className="space-y-4">
                <p className="font-serif text-base text-stone-800 leading-relaxed font-normal whitespace-pre-line">
                  {product.longDescription}
                </p>
                <div className="bg-stone-50 p-4 rounded-lg mt-4 border border-stone-100 flex items-center gap-3">
                  <Sparkles size={20} className="text-amber-500 fill-amber-300" />
                  <p className="text-xs text-stone-600 font-normal">
                    Mọi tác phẩm từ Maison Modern được hoàn thiện bằng công thức may đo thủ công tỉ mỉ, giúp phom dáng bền mãi theo tuế nguyệt thời gian.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'materials' && (
              <div className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                <div className="border border-stone-100 p-4 rounded-xl bg-stone-50/50">
                  <h4 className="font-bold text-xs uppercase tracking-widest font-mono text-stone-900 mb-2">
                    Thành phần chất liệu:
                  </h4>
                  <p className="text-stone-600">{product.material}</p>
                </div>
                <div className="border border-stone-100 p-4 rounded-xl bg-stone-50/50">
                  <h4 className="font-bold text-xs uppercase tracking-widest font-mono text-stone-900 mb-2">
                    Bảo quản & Duy trì phom dáng:
                  </h4>
                  <p className="text-stone-600">{product.instructions}</p>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8">
                {/* Review submission header */}
                <div className="bg-stone-50 border border-stone-100 p-6 rounded-2xl">
                  <h4 className="font-serif text-lg font-bold text-stone-950 flex items-center gap-2 mb-4">
                    <MessageSquare size={18} className="text-stone-700" />
                    <span>Lính viết nhận xét của bạn</span>
                  </h4>
                  
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-stone-700 mb-1">
                          Họ và Tên của bạn: *
                        </label>
                        <input
                          type="text"
                          required
                          value={revAuthor}
                          onChange={(e) => setRevAuthor(e.target.value)}
                          placeholder="Ví dụ: Hoàng Oanh"
                          className="w-full bg-white border border-stone-200 text-xs py-2 px-3 focus:outline-none focus:border-stone-950 rounded-md text-stone-800"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-stone-700 mb-1">
                          Đánh giá số sao (Từ 1 đến 5): *
                        </label>
                        <select
                          value={revRating}
                          onChange={(e) => setRevRating(Number(e.target.value))}
                          className="w-full bg-white border border-stone-200 text-xs py-2 px-3 focus:outline-none focus:border-stone-950 rounded-md text-stone-800 font-mono"
                        >
                          <option value="5">★★★★★ (5 Sao - Xuất sắc)</option>
                          <option value="4">★★★★☆ (4 Sao - Tốt)</option>
                          <option value="3">★★★☆☆ (3 Sao - Trung bình)</option>
                          <option value="2">★★☆☆☆ (2 Sao - Kém)</option>
                          <option value="1">★☆☆☆☆ (1 Sao - Tệ quý)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-stone-700 mb-1">
                        Ý kiến chi tiết: *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={revComment}
                        onChange={(e) => setRevComment(e.target.value)}
                        placeholder="Quý khách vui lòng chia sẻ cảm nhận về chất vải, kiểu dáng của Maison..."
                        className="w-full bg-white border border-stone-200 text-xs py-2 px-3 focus:outline-none focus:border-stone-950 rounded-md text-stone-800"
                      />
                    </div>

                    {revError && <p className="text-red-600 text-xs font-mono">{revError}</p>}
                    {revSuccess && <p className="text-emerald-600 text-xs font-semibold">Đăng đánh giá thành công! Ý kiến của bạn đã được cập nhật.</p>}

                    <button
                      type="submit"
                      className="bg-stone-900 text-white uppercase font-mono tracking-widest text-[10px] border border-transparent hover:bg-stone-950 py-2.5 px-6 rounded-md font-bold transition-colors shadow-sm"
                    >
                      Gửi đánh giá ngay
                    </button>
                  </form>
                </div>

                {/* Reviews List feed */}
                <div className="space-y-4">
                  {productReviews.length === 0 ? (
                    <p className="text-stone-400 py-4 font-mono text-xs">Chưa có đánh giá nào cho sản phẩm này. Hãy viết đánh giá đầu tiên!</p>
                  ) : (
                    productReviews.map((rev) => (
                      <div key={rev.id} className="border-b border-stone-100 pb-5">
                        <div className="flex items-center justify-between gap-2 mb-2 font-mono">
                          <span className="font-bold text-xs text-stone-900">{rev.author}</span>
                          <span className="text-[10px] text-stone-400">{rev.date}</span>
                        </div>
                        <div className="flex text-amber-500 mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={i < Math.floor(rev.rating) ? 'fill-current' : 'text-stone-200'}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-stone-600 font-normal leading-relaxed">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        <div className="mt-16 border-t border-stone-150 pt-12">
          <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 mb-8 text-center sm:text-left">
            Có thể bạn cùng yêu thích
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => {
              const formattedRelPrice = new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
              }).format(p.price);

              return (
                <div
                  key={p.id}
                  onClick={() => {
                    setView('product-detail');
                    setSelectedProductId(p.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white border border-stone-100 hover:border-stone-200 hover:shadow-lg transition-all duration-200 rounded-lg overflow-hidden cursor-pointer flex gap-3 p-2.5 items-center"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded bg-stone-50"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-stone-400 font-mono mb-1">
                      {p.categoryVietnamese}
                    </span>
                    <h4 className="font-serif text-sm font-semibold text-stone-900 hover:text-stone-600 transition-colors line-clamp-1 mb-1">
                      {p.name}
                    </h4>
                    <span className="text-xs font-mono font-bold text-stone-950">
                      {formattedRelPrice}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
