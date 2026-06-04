/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { EcomProvider, useEcom } from './context/EcomContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CatalogView } from './components/CatalogView';
import { ProductDetail } from './components/ProductDetail';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { AuthView } from './components/AuthView';
import { OrderManagementView } from './components/OrderManagementView';
import { PolicyView } from './components/PolicyView';
import { ProductCard } from './components/ProductCard';
import { BRAND_STORY } from './data';
import { Sparkles, ArrowRight, Quote, ShieldCheck, HelpCircle, AlertCircle, ShoppingBag, Heart, Star } from 'lucide-react';

function InnerApp() {
  const { view, setView, products, setCategoryFilter } = useEcom();

  // Highlight 3 featured products on the homepage (Blazer, Satin Dress, Vegan Leather Bag)
  const featuredProducts = products.filter((p) => p.isFeatured);

  const handleHeroExplore = () => {
    setCategoryFilter('all');
    setView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (cat: 'clothing' | 'outfits' | 'accessories') => {
    setCategoryFilter(cat);
    setView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex flex-col font-sans selection:bg-[#1A1A1A] selection:text-white">
      {/* Omni-present Top Header */}
      <Header />

      {/* Main switch routing workspace views */}
      <main className="flex-grow">
        {view === 'home' && (
          <div className="animate-fade-in text-[#1A1A1A]">
            {/* HERO MODULE SECTION */}
            <section className="relative h-[80vh] sm:h-[85vh] bg-[#1A1A1A] text-white overflow-hidden flex items-center">
              {/* Expansive photorealistic high-end background */}
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80"
                  alt="Maison Modern Brand Mood"
                  className="w-full h-full object-cover opacity-40 grayscale-[10%]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/90 via-[#1A1A1A]/50 to-transparent" />
              </div>

              {/* Text contents card */}
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2.5xl space-y-6">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-[#E5E1DA] font-bold">
                    <Sparkles size={14} className="text-[#EA580C] fill-[#EA580C]" />
                    <span>Maison Modern Couture • ÉLÉGANCE VN</span>
                  </div>

                  <h2 id="hero-title" className="font-verdana w-[878px] h-[160px] text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight italic">
                    Thời Thượng<br />& Tinh Tế
                  </h2>

                  <p className="text-[#E5E1DA] text-sm sm:text-base leading-relaxed font-normal max-w-lg">
                    Tối giản trong tư duy, cao cấp trong chất liệu. Bộ sưu tập may đo cao cấp từ linen, tơ tằm nguyên bản khai phóng thần thái trang nhã riêng biệt của bạn.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button
                      onClick={handleHeroExplore}
                      className="px-10 py-4 bg-[#1A1A1A] hover:bg-[#EA580C] border border-[#E5E1DA]/20 text-white text-[11px] uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-md cursor-pointer text-center"
                    >
                      Khám Phá Ngay
                    </button>
                    <button
                      onClick={() => {
                        const target = document.getElementById('featured-products-section');
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="px-10 py-4 bg-transparent border border-white hover:bg-[#FDFCFB] hover:text-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 cursor-pointer text-center"
                    >
                      Bộ Sưu Tập Nổi Bật
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom scroll down guide */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-gray-400 text-[10px] font-mono tracking-widest uppercase">
                <span className="animate-bounce">↓ Cuộn xuống khám phá</span>
              </div>
            </section>

            {/* BRAND VALUE INTRO SUMMARY */}
            <section className="py-16 sm:py-24 bg-[#FDFCFB] border-b border-[#E5E1DA]">
              <div className="max-w-3xl mx-auto px-4 text-center space-y-6">
                <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#EA580C] font-bold block">
                  Câu chuyện thương hiệu
                </span>
                
                <h2 className="font-serif text-2.5xl sm:text-4xl font-bold text-[#1A1A1A] leading-tight italic">
                  {BRAND_STORY.title}
                </h2>
                
                <p className="text-gray-700 font-serif text-base italic leading-relaxed max-w-2xl mx-auto font-medium">
                  "{BRAND_STORY.subtitle}"
                </p>

                <div className="w-12 h-0.5 bg-[#EA580C] mx-auto my-3" />

                <div className="space-y-4 text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
                  {BRAND_STORY.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            </section>

            {/* FEATURED CATEGORIES SECTION (3 MAIN GROUPS REGULATION) */}
            <section className="py-20 bg-[#F5F2EF]/50 border-b border-[#E5E1DA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-md mx-auto mb-12 space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#EA580C] font-semibold block">
                    Phân khúc trưng bày
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] italic">
                    3 Nhóm Sản Phẩm Chính
                  </h3>
                  <p className="text-gray-500 text-xs font-normal">
                    Lựa chọn phân khúc cụ thể thiết kế chuyên gia của Maison chế tác.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Category 1: Quần áo */}
                  <div
                    onClick={() => handleCategoryClick('clothing')}
                    className="group cursor-pointer relative h-80 sm:h-96 rounded-[30px] overflow-hidden shadow-sm border border-[#E5E1DA] transition-all duration-500 hover:shadow-xl"
                  >
                    <div className="absolute inset-0 bg-[#1A1A1A] z-0">
                      <img
                        src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=650&auto=format&fit=crop&q=80"
                        alt="Clothing Collection"
                        className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500 grayscale-[15%]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
                    </div>
                    
                    <div className="absolute bottom-6 left-6 right-6 z-10 text-white flex flex-col gap-1.5">
                      <span className="text-[9px] font-mono tracking-widest uppercase text-gray-300">
                        Sản phẩm chất vải cao cấp
                      </span>
                      <h4 className="font-serif text-lg sm:text-xl font-bold text-white uppercase tracking-wider italic">
                        Quần Áo Thiết Kế
                      </h4>
                      <p className="text-[11px] text-gray-200 line-clamp-1 font-sans">
                        Áo Blazer Linen, Quần tây xếp ly đứng dáng gọn gàng
                      </p>
                      
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-widest uppercase font-bold text-[#EA580C] group-hover:text-white mt-2 transition-all">
                        <span>Khám phá ngay</span>
                        <ArrowRight size={11} className="transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>

                  {/* Category 2: Trang phục */}
                  <div
                    onClick={() => handleCategoryClick('outfits')}
                    className="group cursor-pointer relative h-80 sm:h-96 rounded-[30px] overflow-hidden shadow-sm border border-[#E5E1DA] transition-all duration-500 hover:shadow-xl"
                  >
                    <div className="absolute inset-0 bg-[#1A1A1A] z-0">
                      <img
                        src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=650&auto=format&fit=crop&q=80"
                        alt="Outfits Collection"
                        className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500 grayscale-[15%]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
                    </div>
                    
                    <div className="absolute bottom-6 left-6 right-6 z-10 text-white flex flex-col gap-1.5">
                      <span className="text-[9px] font-mono tracking-widest uppercase text-gray-300">
                        Kiều diễm & sang trọng
                      </span>
                      <h4 className="font-serif text-lg sm:text-xl font-bold text-white uppercase tracking-wider italic">
                        Trang Phục Lộng Lẫy
                      </h4>
                      <p className="text-[11px] text-gray-200 line-clamp-1 font-sans">
                        Bộ đầm Lụa Slip On Satin bóng mượt sang trọng, quyến rũ
                      </p>
                      
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-widest uppercase font-bold text-[#EA580C] group-hover:text-white mt-2 transition-all">
                        <span>Khám phá ngay</span>
                        <ArrowRight size={11} className="transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>

                  {/* Category 3: Phụ kiện */}
                  <div
                    onClick={() => handleCategoryClick('accessories')}
                    className="group cursor-pointer relative h-80 sm:h-96 rounded-[30px] overflow-hidden shadow-sm border border-[#E5E1DA] transition-all duration-500 hover:shadow-xl"
                  >
                    <div className="absolute inset-0 bg-[#1A1A1A] z-0">
                      <img
                        src="https://images.unsplash.com/photo-1547949003-9792a18a2601?w=650&auto=format&fit=crop&q=80"
                        alt="Accessories Collection"
                        className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500 grayscale-[15%]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
                    </div>
                    
                    <div className="absolute bottom-6 left-6 right-6 z-10 text-white flex flex-col gap-1.5">
                      <span className="text-[9px] font-mono tracking-widest uppercase text-gray-300">
                        Món ghép nâng tầm thần thái
                      </span>
                      <h4 className="font-serif text-lg sm:text-xl font-bold text-white uppercase tracking-wider italic">
                        Phụ Kiện Cao Cấp
                      </h4>
                      <p className="text-[11px] text-gray-200 line-clamp-1 font-sans">
                        Túi da thuần chay phom cứng cáp, Kính râm Acetate chống UV
                      </p>
                      
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-widest uppercase font-bold text-[#EA580C] group-hover:text-white mt-2 transition-all">
                        <span>Khám phá ngay</span>
                        <ArrowRight size={11} className="transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* FEATURED HIGHLIGHTS (3 CORE PRODUCTS AS REQUESTED) */}
            <section className="py-20 bg-[#FDFCFB]" id="featured-products-section">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-md mx-auto mb-12 sm:mb-16 space-y-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#EA580C] block">
                    Sản Phẩm Nổi Bật (3/5)
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-[#1A1A1A] italic">
                    Tác Phẩm May Đo Ưu Tú
                  </h3>
                  <p className="text-gray-500 text-xs font-normal">
                    Ba thiết chế tôn vinh thần thái biểu trưng nhất trong gian hàng Maison.
                  </p>
                </div>

                {/* Listing Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {featuredProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>

                {/* Show catalog button bottom */}
                <div className="text-center pt-12 sm:pt-16">
                  <button
                    onClick={handleHeroExplore}
                    className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#EA580C] text-white font-mono text-xs uppercase tracking-[0.2em] font-bold py-4 px-10 rounded-full transition-all duration-300 shadow hover:shadow-lg cursor-pointer"
                  >
                    <span>Khám phá toàn bộ {products.length} sản phẩm</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

              </div>
            </section>

            {/* CUSTOMER QUOTES FEED / TRUST SECTION */}
            <section className="py-20 bg-[#F5F2EF]/60 border-t border-b border-[#E5E1DA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  
                  {/* Left Column: Trust elements */}
                  <div className="lg:col-span-4 space-y-5">
                    <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#EA580C] font-bold block">
                      Đặc tính bảo chính
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3.5xl font-bold text-[#1A1A1A] leading-tight italic">
                      Tại Sao Chọn Maison?
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed font-normal">
                      Vượt lên trên khuôn mẫu may đo công nghiệp phẳng lặng, Maison Modern giữ vững chân giá trị thực tài khang trang.
                    </p>

                    <div className="flex gap-4 pt-3 items-center">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-[#E5E1DA] shadow-sm shrink-0">
                        <ShieldCheck size={18} className="text-[#EA580C]" />
                      </div>
                      <p className="text-xs text-gray-600 text-left font-normal leading-normal">
                        Bảo hành trọn vẹn chỉ may, nút kéo, đồng kiểm trước trả bưu phẩm tận nơi an quốc.
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Quotes Grid representation */}
                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
                    {/* Review card 1 */}
                    <div className="bg-[#FDFCFB] border border-[#E5E1DA] p-6 rounded-[30px] shadow-sm flex flex-col justify-between h-full relative group hover:bg-[#F5F2EF] transition-colors duration-300">
                      <Quote className="absolute top-5 right-5 text-gray-100 fill-gray-50" size={32} />
                      <div className="space-y-4 relative z-10">
                        <div className="flex text-[#EA580C]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={12} className="fill-current" />
                          ))}
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed italic">
                          "Tôi mua blazer linen và quần tây ở đây diện đi ký hợp đồng. Khách hàng khen nức nở trông phom sang trọng tối giản lãng mạn vô cùng. Giao hàng chỉ mất 1 ngày rưỡi ở Sài Gòn!"
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 pt-6 border-t border-[#E5E1DA] mt-4 font-mono text-xs">
                        <span className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-serif font-bold uppercase select-none">
                          K
                        </span>
                        <div>
                          <p className="font-bold text-[#1A1A1A]">Kim Khánh</p>
                          <p className="text-[10px] text-gray-400">CEO / Nhà thiết kế đồ họa</p>
                        </div>
                      </div>
                    </div>

                    {/* Review card 2 */}
                    <div className="bg-[#FDFCFB] border border-[#E5E1DA] p-6 rounded-[30px] shadow-sm flex flex-col justify-between h-full relative group hover:bg-[#F5F2EF] transition-colors duration-300">
                      <Quote className="absolute top-5 right-5 text-gray-100 fill-gray-50" size={32} />
                      <div className="space-y-4 relative z-10">
                        <div className="flex text-[#EA580C]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={12} className="fill-current" />
                          ))}
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed italic">
                          "Đầm Satin đỏ ruby mặc tôn da dã man nực rỡ. Thớ lụa bias-cut dầy dặn không nhăn nhàu bực bội, đóng gói sang chốn sang quý. Sẽ trung thành ủng hộ Maison dài dài."
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 pt-6 border-t border-[#E5E1DA] mt-4 font-mono text-xs">
                        <span className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-serif font-bold uppercase select-none">
                          H
                        </span>
                        <div>
                          <p className="font-bold text-[#1A1A1A]">Huyền My</p>
                          <p className="text-[10px] text-gray-400">Biên tập viên Tạp chí Mỹ thuật</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>
          </div>
        )}

        {view === 'catalog' && <CatalogView />}
        {view === 'product-detail' && <ProductDetail />}
        {view === 'cart' && <CartView />}
        {view === 'checkout' && <CheckoutView />}
        {view === 'account' && (
          <div className="divide-y divide-[#E5E1DA] bg-[#FDFCFB]">
            <AuthView />
            <OrderManagementView />
          </div>
        )}
        {view === 'policy' && <PolicyView />}
      </main>

      {/* Omni-present Bottom Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <EcomProvider>
      <InnerApp />
    </EcomProvider>
  );
}
