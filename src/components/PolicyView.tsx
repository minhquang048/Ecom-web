/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useEcom } from '../context/EcomContext';
import { POLICIES_TEXT } from '../data';
import { Truck, RotateCcw, ShieldCheck, EyeOff, FileText, Clock, FileWarning } from 'lucide-react';

export const PolicyView: React.FC = () => {
  const { activePolicyTab, setActivePolicyTab } = useEcom();

  const activeDoc = POLICIES_TEXT[activePolicyTab];

  const getTabIcon = (tab: 'shipping' | 'refund' | 'warranty' | 'privacy') => {
    switch (tab) {
      case 'shipping':
        return <Truck size={16} />;
      case 'refund':
        return <RotateCcw size={16} />;
      case 'warranty':
        return <ShieldCheck size={16} />;
      case 'privacy':
        return <EyeOff size={16} />;
    }
  };

  return (
    <div className="bg-[#FDFCFB] py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center pb-8 border-b border-[#E5E1DA]">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1A1A] italic">
            Chính Sách & Hướng Dẫn Maison
          </h1>
          <p className="text-gray-500 text-xs tracking-widest font-mono uppercase mt-2.5 max-w-lg mx-auto leading-relaxed">
            Mở ra văn bản quy phạm, bảo trợ vẹn toàn cam kết thượng hạng đồng hành vững chãi.
          </p>
        </div>
 
        {/* Navigation Sidebar & Documents Body grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-start">
          
          {/* Navigation selectors rail column: 3 Cols */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2.5 overflow-x-auto pb-4 lg:pb-0 font-sans tracking-wider text-xs uppercase font-bold text-gray-600 border-b lg:border-b-0 lg:border-r border-[#E5E1DA] pr-0 lg:pr-6 shrink-0 scrollbar-none">
            {(['shipping', 'refund', 'warranty', 'privacy'] as const).map((tab) => {
              const label =
                tab === 'shipping'
                  ? 'Chính sách vận chuyển'
                  : tab === 'refund'
                  ? 'Chính sách đổi trả'
                  : tab === 'warranty'
                  ? 'Bảo hành vàng'
                  : 'Bảo mật thông tin';
 
              return (
                <button
                  key={tab}
                  onClick={() => setActivePolicyTab(tab)}
                  className={`flex items-center gap-2.5 py-3 px-4 rounded-full font-mono text-left tracking-wide shrink-0 transition-all cursor-pointer ${
                    activePolicyTab === tab
                      ? 'bg-[#1A1A1A] text-white shadow-md'
                      : 'bg-white hover:bg-[#F5F2EF] border border-[#E5E1DA]'
                  }`}
                >
                  {getTabIcon(tab)}
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Document contents column: 9 Cols */}
          <div className="lg:col-span-9 bg-white border border-[#E5E1DA] rounded-[32px] p-6 sm:p-10 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E5E1DA] pb-5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] flex items-center gap-2.5 italic">
                <FileText size={20} className="text-[#EA580C]" />
                <span>{activeDoc.title}</span>
              </h2>
              
              <span className="font-mono text-[10px] text-gray-500 bg-[#F5F2EF] py-1 px-3.5 rounded-full flex items-center gap-1.5 border border-[#E5E1DA]">
                <Clock size={11} className="text-[#EA580C]" />
                {activeDoc.lastUpdated}
              </span>
            </div>

            {/* Structured paragraphed content */}
            <div className="space-y-6 text-sm text-gray-650 leading-relaxed font-sans">
              {activeDoc.content.map((pText, iIdx) => (
                <p key={iIdx} className="whitespace-pre-line leading-relaxed font-normal text-gray-700">
                  {pText}
                </p>
              ))}
            </div>

            {/* Footer declaration */}
            <div className="bg-[#F5F2EF] border border-[#E5E1DA] rounded-[24px] p-5 mt-6 flex gap-3.5 items-start">
              <FileWarning size={18} className="text-[#EA580C] mt-0.5 shrink-0" />
              <div>
                <h4 className="text-[11px] uppercase tracking-wider font-mono font-bold text-[#1A1A1A] mb-0.5">Cam Kết Văn Bản Bản Quyền</h4>
                <p className="text-[10px] text-gray-500 leading-normal">
                  Văn bản có giá trị thực thi pháp lý bảo hộ người tiêu dùng nội địa Việt Nam. Quý khách có mọi câu hỏi hay thắc mắc ngoài khuôn khổ quy phạm vui lòng liên hệ ngay tổng đài chăm sóc khách hành chuyên nhiệm 24/7.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
