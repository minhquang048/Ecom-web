/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useEcom } from '../context/EcomContext';
import { ShoppingBag, Eye, Calendar, Sparkles, Inbox, RefreshCw, AlertTriangle, XCircle } from 'lucide-react';

export const OrderManagementView: React.FC = () => {
  const {
    orders,
    currentUser,
    cancelOrder,
    setView,
  } = useEcom();

  // Active view tracker
  const [selectedOrderDetailsId, setSelectedOrderDetailsId] = useState<string | null>(null);

  // Group filter tab
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'shipping' | 'completed' | 'cancelled'>('all');

  // Filter orders by active user & active status tab
  const normalizedEmail = currentUser?.email.toLowerCase() || 'anonymous';
  
  const userOrders = orders.filter((o) => {
    const ownerEmail = o.customerInfo.email.toLowerCase();
    
    // Check tab status match
    if (ownerEmail !== normalizedEmail) return false;
    
    if (activeTab === 'all') return true;
    if (activeTab === 'pending' && o.status === 'pending') return true;
    if (activeTab === 'shipping' && (o.status === 'processing' || o.status === 'shipping')) return true;
    if (activeTab === 'completed' && o.status === 'completed') return true;
    if (activeTab === 'cancelled' && o.status === 'cancelled') return true;
    
    return false;
  });

  const formattedMoney = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const handleCancelAction = (orderId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Quý khách có chắc chắn muốn hủy đơn hàng này không? Sớ vải và lượng tồn kho sản phẩm sẽ được hoàn trả lại.')) {
      cancelOrder(orderId);
    }
  };

  const getStatusBadge = (status: 'pending' | 'processing' | 'shipping' | 'completed' | 'cancelled') => {
    switch (status) {
      case 'pending':
        return (
          <span className="bg-[#EA580C]/10 text-[#EA580C] border border-[#EA580C]/25 text-[10px] font-mono font-bold uppercase tracking-wider py-1 px-3.5 rounded-full">
            Chờ xác nhận
          </span>
        );
      case 'processing':
        return (
          <span className="bg-[#1A1A1A]/5 text-[#1A1A1A] border border-[#E5E1DA] text-[10px] font-mono font-bold uppercase tracking-wider py-1 px-3.5 rounded-full">
            Đang xử lý
          </span>
        );
      case 'shipping':
        return (
          <span className="bg-amber-100 text-[#EA580C] border border-amber-200 text-[10px] font-mono font-bold uppercase tracking-wider py-1 px-3.5 rounded-full animate-pulse">
            Đang giao hàng
          </span>
        );
      case 'completed':
        return (
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-mono font-bold uppercase tracking-wider py-1 px-3.5 rounded-full">
            Đã hoàn tất
          </span>
        );
      case 'cancelled':
        return (
          <span className="bg-stone-100 text-stone-500 border border-stone-200 text-[10px] font-mono font-bold uppercase tracking-wider py-1 px-3.5 rounded-full">
            Đã hủy
          </span>
        );
      default:
        return null;
    }
  };

  const targetedOrder = orders.find((o) => o.id === selectedOrderDetailsId);

  return (
    <div className="bg-[#FDFCFB] py-12 font-sans" id="account-orders-tab">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* If no user is logged in, show a gentle invitation */}
        {!currentUser ? (
          <div className="bg-white border border-[#E5E1DA] rounded-[32px] p-8 text-center max-w-md mx-auto shadow-sm">
            <Inbox size={44} className="text-gray-300 mx-auto mb-4" />
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-2 italic">Đăng đăng nhập để xem đơn hàng</h3>
            <p className="text-gray-500 text-xs leading-relaxed mb-6">
              Vui lòng đăng nhập bằng địa chỉ Email của bạn để đồng bộ bưu kiện, tra cứu hành trạng bưu bàng của Maison Modern.
            </p>
            <button
              onClick={() => setView('account')}
              className="bg-[#1A1A1A] hover:bg-[#EA580C] text-white font-mono text-[10px] uppercase font-bold py-3 px-6 rounded-full transition-colors cursor-pointer"
            >
              Đi tới Đăng nhập ngay
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="border-b border-[#E5E1DA] pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl sm:text-2xl font-bold text-[#1A1A1A] italic">
                  Lịch Sử Đặt Hàng Của Bạn
                </h1>
                <p className="text-gray-400 font-mono text-xs lowercase">tài khoản hoạt động: {currentUser.email}</p>
              </div>

              {/* Instant seeding tool help */}
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                <Sparkles size={14} className="text-[#EA580C] fill-[#EA580C]/20" />
                <span>Trạng thái đơn hàng cập nhật tự động</span>
              </div>
            </div>

            {/* STATUS SELECTORS TAB */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3 border-b border-[#E5E1DA] pb-4 font-sans text-xs">
              {(['all', 'pending', 'shipping', 'completed', 'cancelled'] as const).map((tab) => {
                const count = orders.filter((o) => {
                  const isOwner = o.customerInfo.email.toLowerCase() === normalizedEmail;
                  if (!isOwner) return false;
                  if (tab === 'all') return true;
                  if (tab === 'pending' && o.status === 'pending') return true;
                  if (tab === 'shipping' && (o.status === 'processing' || o.status === 'shipping')) return true;
                  if (tab === 'completed' && o.status === 'completed') return true;
                  if (tab === 'cancelled' && o.status === 'cancelled') return true;
                  return false;
                }).length;

                const label =
                  tab === 'all'
                    ? 'Tất cả'
                    : tab === 'pending'
                    ? 'Chờ xác nhận'
                    : tab === 'shipping'
                    ? 'Giao hàng'
                    : tab === 'completed'
                    ? 'Hoàn thành'
                    : 'Đã hủy';

                return (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setSelectedOrderDetailsId(null);
                    }}
                    className={`py-2 px-5 rounded-full border transition-all text-xs cursor-pointer ${
                      activeTab === tab
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm font-bold'
                        : 'bg-white text-gray-650 border-[#E5E1DA] hover:border-[#EA580C] hover:text-[#EA580C]'
                    }`}
                  >
                    {label} ({count})
                  </button>
                );
              })}
            </div>

            {/* DETAILED DRILLDOWN POPUP */}
            {targetedOrder && (
              <div className="bg-[#1A1A1A] text-white rounded-[32px] p-6 sm:p-10 shadow-2xl border border-[#E5E1DA]/10 space-y-6 animate-fade-in">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-gray-400 block tracking-widest">Đang xem hóa đơn bưu gửi</span>
                    <h3 className="font-mono text-base font-bold text-white tracking-wider">
                      Mã đơn: <span className="text-[#EA580C]">{targetedOrder.id}</span>
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedOrderDetailsId(null)}
                    className="bg-white/10 hover:bg-[#EA580C] text-white py-2 px-5 rounded-full text-xs font-mono font-bold uppercase transition-colors cursor-pointer"
                  >
                    Đóng chi tiết
                  </button>
                </div>

                {/* Recipient card details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div className="bg-black/30 p-5 rounded-[24px] border border-white/5 space-y-1">
                    <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">Bưu nhân thụ hưởng</span>
                    <p className="font-bold text-[#F5F2EF] text-base">{targetedOrder.customerInfo.fullName}</p>
                    <p className="text-gray-300">{targetedOrder.customerInfo.phone}</p>
                    <p className="text-gray-400 font-mono text-xs">{targetedOrder.customerInfo.email}</p>
                  </div>
                  <div className="bg-black/30 p-5 rounded-[24px] border border-white/5 space-y-1">
                    <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">Vị trí địa bàn vận chuyển</span>
                    <p className="text-gray-300 leading-relaxed font-normal">{targetedOrder.customerInfo.address}</p>
                    <div className="pt-2">
                       {getStatusBadge(targetedOrder.status)}
                    </div>
                  </div>
                </div>

                {/* Itemized product lists lines */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#EA580C] border-b border-white/10 pb-2">Danh sách tác phẩm mua</h4>
                  <div className="space-y-3.5">
                    {targetedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-gray-300 text-xs">
                        <div className="flex items-center gap-3">
                          <img src={item.product.image} alt="" className="w-10 h-10 object-cover rounded-xl bg-neutral-900 border border-white/10" />
                          <span>
                            <span className="text-[#EA580C] font-semibold"><b>{item.quantity}x</b></span> {item.product.name} ({item.selectedSize} / {item.selectedColor.name})
                          </span>
                        </div>
                        <span className="font-mono text-white font-semibold">
                          {formattedMoney(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totals computation block */}
                <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-gray-400">
                  <div className="space-y-1">
                    <p>Tạm tính: {formattedMoney(targetedOrder.subtotal)}</p>
                    <p>Phí ship bưu gửi: {targetedOrder.shippingFee === 0 ? 'Miễn phí (FREESHIP)' : formattedMoney(targetedOrder.shippingFee)}</p>
                    <p className="text-white">Phương thức: <span className="text-[#EA580C]">{targetedOrder.paymentMethod.toUpperCase()}</span></p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="block text-[10px] uppercase tracking-widest mb-0.5 text-gray-450">Tổng cộng hóa đơn thành tiền</span>
                    <p className="text-[#EA580C] text-2xl font-extrabold font-mono">{formattedMoney(targetedOrder.total)}</p>
                  </div>
                </div>

                {/* Cancellation trigger inside drilldown popup */}
                {targetedOrder.status === 'pending' && (
                  <div className="pt-4 border-t border-white/10 text-right">
                    <button
                      onClick={(e) => {
                        handleCancelAction(targetedOrder.id, e);
                        setSelectedOrderDetailsId(null);
                      }}
                      className="inline-flex items-center gap-1.5 bg-[#EA580C]/20 text-[#EA580C] hover:bg-[#EA580C] hover:text-white transition-colors py-2.5 px-6 rounded-full text-xs font-mono uppercase tracking-wider font-bold cursor-pointer"
                    >
                      <XCircle size={14} />
                      <span>Yêu cầu Hủy đơn hàng này</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ORDERS TABLE LOG */}
            {userOrders.length === 0 ? (
              <div className="bg-white border border-[#E5E1DA] rounded-[32px] p-12 text-center shadow-sm">
                <Inbox size={40} className="text-gray-300 mx-auto mb-4" />
                <h3 className="font-serif text-base font-bold text-[#1A1A1A] mb-1 italic">Không tìm thấy đơn hàng phù hợp</h3>
                <p className="text-gray-500 text-xs mb-6">Bạn chưa có đơn đặt hàng nào trong danh mục lọc này.</p>
                <button
                  onClick={() => setView('catalog')}
                  className="bg-[#1A1A1A] hover:bg-[#EA580C] text-white font-mono text-[10px] uppercase tracking-widest py-3 px-6 rounded-full transition-colors cursor-pointer"
                >
                  Ghé cửa hàng mua ngay
                </button>
              </div>
            ) : (
              <div className="bg-white border border-[#E5E1DA] rounded-[32px] overflow-hidden shadow-sm">
                {/* Desktop layout table list */}
                <div className="min-w-full divide-y divide-[#E5E1DA] hidden md:block">
                  <div className="bg-[#F5F2EF] p-4 grid grid-cols-12 text-[10px] font-mono tracking-widest font-bold uppercase text-gray-500 text-left">
                    <div className="col-span-2">Mã Đơn hàng</div>
                    <div className="col-span-2">Ngày Khởi Tạo</div>
                    <div className="col-span-3">Mô tả tóm tắt sản phẩm</div>
                    <div className="col-span-2">Thành Tiền</div>
                    <div className="col-span-2">Hành Trạng</div>
                    <div className="col-span-1 text-right">Thao tác</div>
                  </div>

                  <div className="divide-y divide-[#E5E1DA]">
                    {userOrders.map((o) => {
                      const firstItemDesc = o.items[0]
                        ? `${o.items[0].product.name} (${o.items[0].selectedSize})`
                        : '';
                      const extraItemsSuffix = o.items.length > 1 ? ` & và ${o.items.length - 1} món khác` : '';

                      return (
                        <div
                          key={o.id}
                          className="p-4 grid grid-cols-12 items-center text-xs text-gray-600 hover:bg-[#F5F2EF]/40 cursor-pointer transition-colors"
                          onClick={() => setSelectedOrderDetailsId(o.id)}
                        >
                          <div className="col-span-2 font-mono font-bold text-[#1A1A1A]">{o.id}</div>
                          <div className="col-span-2 font-mono text-gray-400">{o.date}</div>
                          <div className="col-span-3 font-medium text-gray-800 truncate pr-4">
                            {firstItemDesc}
                            <span className="text-gray-400 font-mono italic">{extraItemsSuffix}</span>
                          </div>
                          <div className="col-span-2 font-mono text-[#EA580C] font-semibold">{formattedMoney(o.total)}</div>
                          <div className="col-span-2">{getStatusBadge(o.status)}</div>
                          <div className="col-span-1 text-right flex justify-end gap-2.5">
                            <button
                              onClick={() => setSelectedOrderDetailsId(o.id)}
                              className="text-gray-400 hover:text-[#EA580C] p-1 cursor-pointer"
                              title="Xem chi tiết"
                            >
                              <Eye size={15} />
                            </button>
                            {o.status === 'pending' && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCancelAction(o.id, e);
                                }}
                                className="text-gray-400 hover:text-red-600 p-1 font-bold font-mono text-[10px] uppercase tracking-wider underline shrink-0 cursor-pointer"
                                title="Hủy đơn hàng"
                              >
                                Hủy đơn
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile list view layout */}
                <div className="md:hidden divide-y divide-[#E5E1DA]">
                  {userOrders.map((o) => (
                    <div
                      key={o.id}
                      onClick={() => setSelectedOrderDetailsId(o.id)}
                      className="p-4 space-y-2.5 text-xs text-gray-700 hover:bg-[#F5F2EF]/30 cursor-pointer"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono font-bold text-[#1A1A1A]">{o.id}</span>
                        <span className="text-[10px] text-gray-450 font-mono">{o.date}</span>
                      </div>
                      <p className="text-gray-500 truncate leading-relaxed font-sans">
                        {o.items.map((i) => `${i.quantity}x ${i.product.name}`).join(', ')}
                      </p>
                      <div className="flex justify-between items-center pt-1">
                        <span className="font-mono text-[#EA580C] font-bold">{formattedMoney(o.total)}</span>
                        {getStatusBadge(o.status)}
                      </div>
                      {o.status === 'pending' && (
                        <div className="text-right pt-2 border-t border-[#E5E1DA]/60">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCancelAction(o.id, e);
                            }}
                            className="bg-[#F5F2EF] hover:bg-red-50 text-gray-600 hover:text-red-700 font-mono text-[9px] uppercase tracking-widest py-1 px-3.5 rounded-full cursor-pointer"
                          >
                            Hủy đơn này
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
