/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useEcom } from '../context/EcomContext';
import { Search, ShoppingBag, User, Menu, X, Landmark, Heart, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    view,
    setView,
    cart,
    currentUser,
    searchQuery,
    setSearchQuery,
    setCategoryFilter,
  } = useEcom();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const cartItemsCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setView('catalog');
    setMobileMenuOpen(false);
  };

  const navToCategory = (cat: 'all' | 'clothing' | 'outfits' | 'accessories') => {
    setCategoryFilter(cat);
    setView('catalog');
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FDFCFB]/95 backdrop-blur-md border-b border-[#E5E1DA] transition-all duration-300">
      {/* Promo banner strip */}
      <div className="bg-[#1A1A1A] text-[#FDFCFB] text-[11px] font-mono tracking-[0.2em] py-2 px-4 text-center uppercase flex items-center justify-center gap-1.5 border-b border-[#E5E1DA]">
        <Sparkles size={11} className="text-[#EA580C] fill-[#EA580C]" />
        <span>Giao Hàng Miễn Phí Cho Đơn Hàng Từ 1.000.000đ • CODE: MAISONCOUTURE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Hamburg Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#1A1A1A] hover:text-[#EA580C] transition-colors p-1 focus:outline-none"
              aria-label="Toggle menu"
              id="btn-mobile-menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <button
              onClick={() => {
                setView('home');
                setCategoryFilter('all');
              }}
              className="text-left focus:outline-none focus:ring-0 group"
              id="logo-brand"
            >
              <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-[0.2em] text-[#1A1A1A] uppercase italic group-hover:text-[#EA580C] transition-colors">
                MAISON MODERN
              </h1>
              <p className="hidden sm:block text-[9px] font-mono tracking-[0.25em] text-gray-400 uppercase -mt-1 group-hover:text-gray-600 transition-colors">
                Thẩm Mỹ Tối Giản • ÉLÉGANCE
              </p>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 font-sans text-xs tracking-[0.15em] uppercase font-semibold text-[#1A1A1A]">
            <button
              onClick={() => {
                setView('home');
                setCategoryFilter('all');
              }}
              className={`hover:opacity-50 transition-all relative py-2 ${
                view === 'home' ? 'text-[#EA580C] border-b border-[#1A1A1A] pb-1' : 'text-[#1A1A1A]'
              }`}
              id="nav-home"
            >
              Trang Chủ
            </button>
            <button
              onClick={() => navToCategory('all')}
              className={`hover:opacity-50 transition-all relative py-2 ${
                view === 'catalog' ? 'text-[#EA580C] border-b border-[#1A1A1A] pb-1' : 'text-[#1A1A1A]'
              }`}
              id="nav-catalog"
            >
              Cửa Hàng
            </button>
            <button
              onClick={() => navToCategory('clothing')}
              className="hover:opacity-50 transition-all relative py-2 text-[#1A1A1A]"
              id="nav-clothing"
            >
              Quần Áo
            </button>
            <button
              onClick={() => navToCategory('outfits')}
              className="hover:opacity-50 transition-all relative py-2 text-[#1A1A1A]"
              id="nav-outfits"
            >
              Trang Phục
            </button>
            <button
              onClick={() => navToCategory('accessories')}
              className="hover:opacity-50 transition-all relative py-2 text-[#1A1A1A]"
              id="nav-accessories"
            >
              Phụ Kiện
            </button>
            <button
              onClick={() => setView('policy')}
              className={`hover:opacity-50 transition-all relative py-2 ${
                view === 'policy' ? 'text-[#EA580C] border-b border-[#1A1A1A] pb-1' : 'text-[#1A1A1A]'
              }`}
              id="nav-policies"
            >
              Chính Sách
            </button>
          </nav>

          {/* Search, Account, Cart Tools */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search toggler */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="text"
                placeholder="Tìm sản phẩm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`transition-all duration-300 ease-in-out bg-[#F5F2EF] text-xs text-[#1A1A1A] border border-[#E5E1DA] rounded-full px-3 py-1.5 focus:outline-none focus:border-[#1A1A1A] placeholder-gray-400 ${
                  showSearchInput ? 'w-40 sm:w-56 opacity-100' : 'w-0 opacity-0 pointer-events-none border-none'
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  if (showSearchInput && searchQuery) {
                    setView('catalog');
                  } else {
                    setShowSearchInput(!showSearchInput);
                  }
                }}
                className="text-[#1A1A1A] hover:text-[#EA580C] transition-colors p-1 focus:outline-none"
                aria-label="Search"
                id="btn-trigger-search"
              >
                <Search size={20} />
              </button>
            </form>

            {/* Profile account shortcut */}
            <button
              onClick={() => setView('account')}
              className={`text-[#1A1A1A] hover:text-[#EA580C] transition-colors p-1 focus:outline-none flex items-center gap-1 sm:gap-1.5 relative group`}
              aria-label="Account"
              id="btn-nav-account"
            >
              <User size={20} />
              {currentUser ? (
                <span className="hidden lg:inline text-xs font-semibold max-w-[100px] truncate">
                  {currentUser.fullName}
                </span>
              ) : (
                <span className="hidden lg:inline text-[11px] font-semibold tracking-wider uppercase">
                  TÀI KHOẢN
                </span>
              )}
              {currentUser && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#EA580C] rounded-full ring-2 ring-white" />
              )}
            </button>

            {/* Cart Widget */}
            <button
              onClick={() => setView('cart')}
              className="text-[#1A1A1A] hover:text-[#EA580C] transition-colors p-1 focus:outline-none relative flex items-center"
              aria-label="Cart"
              id="btn-nav-cart"
            >
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#EA580C] text-white font-mono text-[8px] px-1.5 py-0.5 rounded-full flex items-center justify-center font-bold animate-pulse">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Slide-down Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white/95 px-4 pt-4 pb-6 space-y-3 shadow-lg flex flex-col font-sans transition-all duration-300">
          <button
            onClick={() => {
              setView('home');
              setMobileMenuOpen(false);
            }}
            className="text-left text-sm font-medium uppercase tracking-wider text-stone-800 py-2 hover:bg-stone-50 px-2 rounded-sm"
          >
            Trang Chủ
          </button>
          <button
            onClick={() => navToCategory('all')}
            className="text-left text-sm font-medium uppercase tracking-wider text-stone-800 py-2 hover:bg-stone-50 px-2 rounded-sm"
          >
            Tất Cả Sản Phẩm
          </button>
          <button
            onClick={() => navToCategory('clothing')}
            className="text-left text-sm font-medium uppercase tracking-wider text-stone-800 py-2 hover:bg-stone-50 px-2 rounded-sm pl-6 border-l border-stone-200"
          >
            Quần Áo
          </button>
          <button
            onClick={() => navToCategory('outfits')}
            className="text-left text-sm font-medium uppercase tracking-wider text-stone-800 py-2 hover:bg-stone-50 px-2 rounded-sm pl-6 border-l border-stone-200"
          >
            Trang Phục
          </button>
          <button
            onClick={() => navToCategory('accessories')}
            className="text-left text-sm font-medium uppercase tracking-wider text-stone-800 py-2 hover:bg-stone-50 px-2 rounded-sm pl-6 border-l border-stone-200"
          >
            Phụ Kiện
          </button>
          <button
            onClick={() => {
              setView('policy');
              setMobileMenuOpen(false);
            }}
            className="text-left text-sm font-medium uppercase tracking-wider text-stone-800 py-2 hover:bg-stone-50 px-2 rounded-sm text-stone-600"
          >
            Các Chính Sách
          </button>

          {currentUser ? (
            <button
              onClick={() => {
                setView('account');
                setMobileMenuOpen(false);
              }}
              className="text-left text-sm font-medium uppercase tracking-wider text-stone-800 py-2 bg-stone-50 px-3 rounded-sm flex items-center justify-between"
            >
              <span>Tài khoản: {currentUser.fullName}</span>
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
            </button>
          ) : (
            <button
              onClick={() => {
                setView('account');
                setMobileMenuOpen(false);
              }}
              className="text-center text-sm font-medium uppercase tracking-wider text-white py-2.5 bg-stone-900 hover:bg-stone-950 transition-colors px-4 rounded-md"
            >
              Đăng Nhập / Đăng Ký
            </button>
          )}
        </div>
      )}
    </header>
  );
};
