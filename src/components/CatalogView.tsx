/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { useEcom } from '../context/EcomContext';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, Search, ArrowUpDown, HelpCircle, RefreshCw } from 'lucide-react';

export const CatalogView: React.FC = () => {
  const {
    products,
    categoryFilter,
    setCategoryFilter,
    sortOption,
    setSortOption,
    searchQuery,
    setSearchQuery,
  } = useEcom();

  // Filter & Sort Logic combined using useMemo
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Category Filter
    if (categoryFilter !== 'all') {
      result = result.filter((p) => p.category === categoryFilter);
    }

    // 2. Search Query matching
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.shortDescription.toLowerCase().includes(query) ||
          p.longDescription.toLowerCase().includes(query) ||
          p.material.toLowerCase().includes(query)
      );
    }

    // 3. Sorting
    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating') {
      result.sort((a, b) => b.stars - a.stars);
    }
    // 'popularity' keeps original sequence defined in data

    return result;
  }, [products, categoryFilter, searchQuery, sortOption]);

  const clearAllFilters = () => {
    setCategoryFilter('all');
    setSearchQuery('');
    setSortOption('popularity');
  };

  return (
    <div className="bg-[#FDFCFB] py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner header inside catalog page */}
        <div className="bg-[#1A1A1A] text-white rounded-[40px] p-8 sm:p-14 mb-10 relative overflow-hidden flex flex-col justify-center min-h-[240px] border border-[#E5E1DA]">
          {/* Faded background image */}
          <div className="absolute inset-0 opacity-30 grayscale-[10%]">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=80"
              alt="Catalog fashion banner"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-10 max-w-xl space-y-3">
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#EA580C] font-extrabold block">
              Maison Haute Couture 2026
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight italic">
              Bản Phối Thời Thượng Tối Giản
            </h2>
            <p className="text-[#E5E1DA] text-xs sm:text-sm leading-relaxed font-normal">
              Cảm hứng thăng hoa từ những gam màu trung tính và đường may thanh tú tỉ mỉ, đồng hành cùng khí chất kiêu sa vượt thời gian.
            </p>
          </div>
        </div>

        {/* Filter controls Layout */}
        <div className="bg-[#FDFCFB] border border-[#E5E1DA] p-5 rounded-[24px] shadow-sm mb-10 flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Categories Tab selectors */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto font-sans text-[11px] uppercase tracking-wider font-bold">
            {(['all', 'clothing', 'outfits', 'accessories'] as const).map((tab) => {
              const label =
                tab === 'all'
                  ? 'Tất cả'
                  : tab === 'clothing'
                  ? 'Quần Áo'
                  : tab === 'outfits'
                  ? 'Trang phục'
                  : 'Phụ kiện';

              return (
                <button
                  key={tab}
                  onClick={() => setCategoryFilter(tab)}
                  className={`py-2.5 px-5 rounded-full border transition-all duration-300 cursor-pointer ${
                    categoryFilter === tab
                      ? 'bg-[#EA580C] border-[#EA580C] text-white font-extrabold shadow-sm'
                      : 'bg-[#FDFCFB] border-[#E5E1DA] hover:border-[#1A1A1A] text-[#1A1A1A]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Sorter & Search summary tool right */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            {/* Search metadata indicator */}
            {searchQuery && (
              <div className="flex items-center gap-1.5 text-gray-600 text-xs font-mono bg-[#F5F2EF] border border-[#E5E1DA] py-2 px-4 rounded-full w-full sm:w-auto justify-between">
                <span>Từ khóa: "{searchQuery}"</span>
                <button onClick={() => setSearchQuery('')} className="text-[#1A1A1A] font-bold hover:text-[#EA580C] pl-2 cursor-pointer">
                  ×
                </button>
              </div>
            )}

            {/* Sorter Dropdown dropdown */}
            <div className="flex items-center gap-2 bg-[#F5F2EF]/80 border border-[#E5E1DA] rounded-full px-4 py-2 w-full sm:w-auto select-none">
              <ArrowUpDown size={13} className="text-[#EA580C]" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                className="bg-transparent text-xs text-[#1A1A1A] focus:outline-none focus:ring-0 cursor-pointer font-semibold font-sans w-full"
              >
                <option value="popularity">Sắp xếp: Phổ biến</option>
                <option value="price-asc">Sắp xếp: Giá từ thấp đến cao</option>
                <option value="price-desc">Sắp xếp: Giá từ cao đến thấp</option>
                <option value="rating">Sắp xếp: Đánh giá cao nhất</option>
              </select>
            </div>
          </div>

        </div>

        {/* Dynamic products Grid */}
        {processedProducts.length === 0 ? (
          <div className="bg-[#F5F2EF]/60 border border-[#E5E1DA] rounded-[30px] py-16 px-6 text-center max-w-md mx-auto shadow-sm">
            <HelpCircle size={44} className="text-gray-300 mx-auto mb-4" />
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-1 italic">Không tìm thấy sản phẩm nào</h3>
            <p className="text-gray-500 text-xs mb-6">
              Bộ lọc hoặc từ khóa tìm kiếm của bạn không khớp với 5 sản phẩm thời trang mẫu của Maison.
            </p>
            <button
              onClick={clearAllFilters}
              className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#EA580C] text-white font-mono text-[10px] uppercase font-bold py-3 px-6 rounded-full transition-colors cursor-pointer"
            >
              <RefreshCw size={12} className="animate-spin" />
              <span>Thiết lập lại bộ lọc</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {processedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Extra total status indicator footer */}
        <p className="text-center text-xs text-gray-400 font-mono mt-12 mb-4 font-semibold">
          Hiển thị {processedProducts.length} trên 5 sản phẩm có sẵn của dòng Maison Modern.
        </p>

      </div>
    </div>
  );
};
