/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useEcom } from '../context/EcomContext';
import { Mail, Phone, MapPin, Instagram, Facebook, ShieldCheck, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setView, setCategoryFilter, setActivePolicyTab } = useEcom();

  const handlePolicyLink = (tab: 'shipping' | 'refund' | 'warranty' | 'privacy') => {
    setActivePolicyTab(tab);
    setView('policy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryLink = (cat: 'all' | 'clothing' | 'outfits' | 'accessories') => {
    setCategoryFilter(cat);
    setView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#E5E1DA] font-sans border-t border-[#E5E1DA]/15">
      {/* Top Footer Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand narrative */}
        <div className="space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-[0.2em] text-white italic">
            MAISON MODERN
          </h2>
          <p className="text-xs text-[#EA580C] font-mono tracking-widest uppercase">
            Thái độ thanh lịch – Ngôn ngữ tối giản
          </p>
          <p className="text-[#E5E1DA]/80 text-sm leading-relaxed max-w-sm">
            Tôn vinh vẻ đẹp nguyên bản thông qua những phom dáng thanh tú, chất liệu tinh tuyển bền vững cùng độ tinh xảo ngập tràn tự ái thiết kế.
          </p>
          <div className="flex space-x-4 pt-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gray-800 flex items-center justify-center hover:border-[#EA580C] hover:text-[#EA580C] transition-all text-[#E5E1DA]/55"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gray-800 flex items-center justify-center hover:border-[#EA580C] hover:text-[#EA580C] transition-all text-[#E5E1DA]/55"
              aria-label="Facebook"
            >
              <Facebook size={16} />
            </a>
          </div>
        </div>

        {/* Collections links */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-white font-mono">
            Khám phá bộ sưu tập
          </h3>
          <ul className="space-y-2.5 text-sm text-[#E5E1DA]/80">
            <li>
              <button
                onClick={() => handleCategoryLink('all')}
                className="hover:text-[#EA580C] transition-colors cursor-pointer text-left"
              >
                Tất cả sản phẩm
              </button>
            </li>
            <li>
              <button
                onClick={() => handleCategoryLink('clothing')}
                className="hover:text-[#EA580C] transition-colors cursor-pointer text-left"
              >
                Quần áo thiết kế
              </button>
            </li>
            <li>
              <button
                onClick={() => handleCategoryLink('outfits')}
                className="hover:text-[#EA580C] transition-colors cursor-pointer text-left"
              >
                Trang phục đầm & bộ đồ
              </button>
            </li>
            <li>
              <button
                onClick={() => handleCategoryLink('accessories')}
                className="hover:text-[#EA580C] transition-colors cursor-pointer text-left"
              >
                Phụ kiện da & kính râm
              </button>
            </li>
          </ul>
        </div>

        {/* Customer supports policy links */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-white font-mono">
            Hỗ trợ & Chính sách
          </h3>
          <ul className="space-y-2.5 text-sm text-[#E5E1DA]/80">
            <li>
              <button
                onClick={() => handlePolicyLink('shipping')}
                className="hover:text-[#EA580C] transition-colors duration-150 text-left"
              >
                Chính sách vận chuyển
              </button>
            </li>
            <li>
              <button
                onClick={() => handlePolicyLink('refund')}
                className="hover:text-[#EA580C] transition-colors duration-150 text-left"
              >
                Chính sách đổi trả 7 ngày
              </button>
            </li>
            <li>
              <button
                onClick={() => handlePolicyLink('warranty')}
                className="hover:text-[#EA580C] transition-colors duration-150 text-left"
              >
                Dịch vụ bảo hành vàng
              </button>
            </li>
            <li>
              <button
                onClick={() => handlePolicyLink('privacy')}
                className="hover:text-[#EA580C] transition-colors duration-150 text-left"
              >
                Chính sách bảo mật dữ liệu
              </button>
            </li>
          </ul>
        </div>

        {/* Brand Contacts */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-white font-mono">
            Maison liên hệ
          </h3>
          <ul className="space-y-3.5 text-sm text-[#E5E1DA]/85">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="text-gray-500 mt-1 shrink-0" />
              <span className="leading-relaxed">
                Tháp Tài Chính Bitexco, Q. 1, TP. Hồ Chí Minh
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-gray-500 shrink-0" />
              <span>(+84) 900-MODERN</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-gray-500 shrink-0" />
              <span>contact@maisonmodern.com</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Middle badge line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5E1DA]/50 font-mono">
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-[#EA580C]" />
          <span>Thời trang Xanh - Chất liệu tự nhiên bền vững thân thiện môi trường</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Cam kết sản phẩm thật 100% hình ảnh tự quay chụp độc quyền</span>
        </div>
      </div>

      {/* Bottom copy row */}
      <div className="bg-[#111111] py-6 text-center text-xs text-[#E5E1DA]/40 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Maison Modern. Hoàn thiện với chất lượng may đo cao cấp.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition-colors uppercase tracking-[0.2em] text-[10px] bg-transparent border border-gray-800 py-1.5 px-3 rounded-full cursor-pointer focus:outline-none"
            aria-label="Back to top"
            id="footer-back-to-top"
          >
            <span>Trở Lên Đầu</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
};
