/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useEcom } from '../context/EcomContext';
import { User, Mail, ShieldCheck, Heart, UserPlus, LogIn, Key, Compass } from 'lucide-react';

export const AuthView: React.FC = () => {
  const {
    currentUser,
    registerCustomer,
    loginCustomer,
    loginWithGoogle,
    logoutCustomer,
    setView,
  } = useEcom();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  // Input fields state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // Validate state
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!email.trim() || !password.trim()) {
      setAuthError('Vui lòng điền đầy đủ Email và Mật khẩu.');
      return;
    }

    setLoading(true);
    try {
      const success = await loginCustomer(email.trim(), password.trim());
      if (success) {
        setAuthSuccess('Đăng nhập thành công! Đang chuyển hướng...');
        setTimeout(() => {
          setAuthSuccess('');
          setView('account');
        }, 1000);
      } else {
        setAuthError('Địa chỉ Email không khớp với bất kỳ tài khoản nào tại Maison hoặc sai mật khẩu.');
      }
    } catch (err: any) {
      setAuthError(err.message || 'Lỗi đăng nhập. Vui lòng kiểm tra lại thông tin.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!email.trim() || !fullName.trim() || !phone.trim() || !address.trim() || !password.trim()) {
      setAuthError('Vui lòng điền đầy đủ tất cả thông tin đăng ký.');
      return;
    }

    if (password.trim().length < 6) {
      setAuthError('Mật khẩu của quý khách phải chứa tối thiểu 6 ký tự.');
      return;
    }

    setLoading(true);
    try {
      const validatedEmail = email.trim().toLowerCase();
      const success = await registerCustomer(validatedEmail, fullName, phone, address, password.trim());

      if (success) {
        setAuthSuccess('Tạo tài khoản thành công! Khởi tạo phiên làm việc...');
        setTimeout(() => {
          setAuthSuccess('');
          setView('account');
        }, 1000);
      } else {
        setAuthError('Không thể hoàn tất đăng ký.');
      }
    } catch (err: any) {
      setAuthError(err.message || 'Lỗi đăng ký từ Firebase Auth.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignInClick = async () => {
    setAuthError('');
    setAuthSuccess('');
    setLoading(true);
    try {
      const success = await loginWithGoogle();
      if (success) {
        setAuthSuccess('Đăng nhập bằng Google thành công! Đang chuyển hướng...');
        setTimeout(() => {
          setAuthSuccess('');
          setView('account');
        }, 1000);
      } else {
        setAuthError('Không thể đăng nhập bằng Google. Vùi lòng thử lại.');
      }
    } catch (err: any) {
      setAuthError(err.message || 'Đăng nhập Google thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutCustomer();
    setAuthError('');
    setAuthSuccess('');
    setView('home');
  };

  // If already logged in, render brief Profile summaries and direct link to orders
  if (currentUser) {
    return (
      <div className="py-12 max-w-4xl mx-auto px-4 font-sans grid grid-cols-1 md:grid-cols-12 gap-8 bg-[#FDFCFB]">
        {/* Left Card: Customer Details */}
        <div className="md:col-span-4 bg-white border border-[#E5E1DA] rounded-[32px] p-6 text-center shadow-sm">
          <div className="w-16 h-16 bg-[#1A1A1A] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-serif text-2xl font-bold uppercase border border-[#E5E1DA]">
            {currentUser.fullName.charAt(0)}
          </div>
          <h2 className="font-serif text-lg font-bold text-[#1A1A1A] mb-1 italic">{currentUser.fullName}</h2>
          <p className="text-xs text-gray-400 font-mono mb-4">{currentUser.email}</p>
          
          <span className="inline-block bg-[#EA580C]/10 border border-[#EA580C]/20 text-[10px] text-[#EA580C] tracking-widest font-mono uppercase font-bold py-1 px-3.5 rounded-full mb-6">
            Thành viên VIP
          </span>

          <button
            onClick={handleLogout}
            className="w-full bg-[#F5F2EF] hover:bg-[#E5E1DA] text-gray-700 font-mono text-[10px] uppercase font-bold py-2 px-3 rounded-full transition-colors cursor-pointer"
            id="btn-logout"
          >
            Đăng xuất Tài khoản
          </button>
        </div>

        {/* Right Info: Detailed settings */}
        <div className="md:col-span-8 bg-white border border-[#E5E1DA] rounded-[32px] p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="font-serif text-lg font-bold text-[#1A1A1A] border-b border-[#E5E1DA] pb-3 flex items-center gap-2 italic">
            <User size={18} className="text-[#EA580C]" />
            <span>Thông tin Khách hàng liên lạc</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-gray-600">
            <div>
              <span className="text-gray-400 uppercase tracking-widest block text-[9px] mb-0.5">Số điện thoại liên hệ</span>
              <p className="text-[#1A1A1A] font-bold text-sm">{currentUser.phone}</p>
            </div>
            <div>
              <span className="text-gray-400 uppercase tracking-widest block text-[9px] mb-0.5">Số dư tích điểm</span>
              <p className="text-[#EA580C] font-extrabold text-sm">350 MODERN-POINTS</p>
            </div>
          </div>

          <div>
            <span className="text-gray-400 uppercase tracking-widest block text-[9px] font-mono mb-1">Địa chỉ giao hàng mặc định</span>
            <p className="text-gray-700 text-sm leading-relaxed font-sans font-medium bg-[#F5F2EF]/70 p-4 rounded-2xl border border-[#E5E1DA]/60">{currentUser.address}</p>
          </div>

          <div className="pt-4 border-t border-[#E5E1DA] flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setView('catalog')}
              className="flex-grow bg-[#1A1A1A] hover:bg-[#EA580C] text-white font-mono text-xs uppercase tracking-widest font-bold py-3.5 px-4 rounded-full text-center transition-colors shadow-sm cursor-pointer"
            >
              Tiếp tục mua hàng
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('account-orders-tab');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex-grow bg-[#F5F2EF] hover:bg-[#E5E1DA] text-gray-800 font-mono text-xs uppercase tracking-widest font-bold py-3.5 px-4 rounded-full text-center transition-colors cursor-pointer"
            >
              Xem danh sách đơn hàng
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- TABBED FORMS VIEW ---

  return (
    <div className="bg-[#FDFCFB] py-12 sm:py-16 font-sans">
      <div className="max-w-md mx-auto px-4">
        
        {/* Toggle selectors tab */}
        <div className="flex bg-[#F5F2EF] border border-[#E5E1DA] rounded-full p-1 mb-6 shadow-sm font-sans font-bold text-xs uppercase tracking-widest text-[#1A1A1A]">
          <button
            onClick={() => {
              setActiveTab('login');
              setAuthError('');
              setAuthSuccess('');
            }}
            className={`flex-grow py-3 rounded-full flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'login' ? 'bg-[#1A1A1A] text-white shadow-sm font-bold' : 'hover:text-[#EA580C]'
            }`}
          >
            <LogIn size={13} />
            <span>Đăng Nhập</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('register');
              setAuthError('');
              setAuthSuccess('');
            }}
            className={`flex-grow py-3 rounded-full flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'register' ? 'bg-[#1A1A1A] text-white shadow-sm font-bold' : 'hover:text-[#EA580C]'
            }`}
          >
            <UserPlus size={13} />
            <span>Đăng Ký</span>
          </button>
        </div>

        {/* Info label helper */}
        <div className="bg-white border border-[#E5E1DA] rounded-[32px] p-6 sm:p-8 shadow-md">
          {activeTab === 'login' ? (
            // --- LOGIN FORM ---
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="text-center pb-2">
                <h2 className="font-serif text-xl font-bold text-[#1A1A1A] italic">Mừng quay lại Maison</h2>
                <p className="text-gray-500 text-xs mt-1">Đăng nhập tài khoản của bạn để truy cập chi tiết bưu kiện</p>
              </div>

              {/* Instant Test helper banner */}
              <div className="bg-[#F5F2EF] border border-[#E5E1DA]/60 p-3.5 rounded-2xl text-gray-700 text-[11px] leading-relaxed font-mono">
                💡 <b>Tài khoản thử nghiệm nhanh:</b><br />
                Email: <span className="font-bold underline text-[#EA580C] cursor-pointer" onClick={() => setEmail('minhquang048@gmail.com')}>minhquang048@gmail.com</span><br />
                Mật khẩu: <span className="font-bold text-[#1A1A1A]">Màu tùy ý (Vd: 123456)</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                    Địa chỉ Email đăng nhập: *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#F5F2EF]/40 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                    Mật khẩu bí mật: *
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#F5F2EF]/40 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A] font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono py-1.5 text-gray-500">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-[#1A1A1A] accent-[#EA580C] focus:ring-0" />
                  <span>Duy trì đăng nhập</span>
                </label>
                <span className="hover:text-[#EA580C] cursor-pointer underline">Quên mật khẩu?</span>
              </div>

              {authError && <p className="text-red-700 font-mono text-xs">{authError}</p>}
              {authSuccess && <p className="text-emerald-600 font-mono text-xs font-semibold">{authSuccess}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1A1A1A] hover:bg-[#EA580C] text-white uppercase font-mono tracking-widest text-[#10px] font-bold py-3.5 px-4 rounded-full transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2 disabled:bg-stone-400"
                id="btn-submit-login"
              >
                {loading ? 'Đang xác thực...' : 'Đăng Nhập Ngay'}
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-[#E5E1DA]"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-[10px] uppercase font-mono tracking-widest font-bold">Hoặc</span>
                <div className="flex-grow border-t border-[#E5E1DA]"></div>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignInClick}
                className="w-full bg-white hover:bg-[#F5F2EF] text-[#1A1A1A] border border-[#E5E1DA] uppercase font-mono tracking-widest text-[10px] font-bold py-3.5 px-4 rounded-full transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.74-.08-1.3-.175-1.85h-10.618z" />
                </svg>
                <span>Đăng nhập bằng Google</span>
              </button>
            </form>
          ) : (
            // --- REGISTER FORM ---
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="text-center pb-2">
                <h2 className="font-serif text-xl font-bold text-[#1A1A1A] italic">Kiến tạo Tài khoản mới</h2>
                <p className="text-gray-500 text-xs mt-1">Gia nhập cộng đồng thượng khách tối giản tại Maison</p>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                    Họ và Tên đầy đủ: *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ví dụ: Hoàng Bảo Ngọc"
                    className="w-full bg-[#F5F2EF]/40 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                    Địa chỉ Email liên hệ: *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#F5F2EF]/40 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A] font-mono"
                  />
                </div>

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
                    className="w-full bg-[#F5F2EF]/40 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                    Địa chỉ nhận bưu kiện mặc định: *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Số nhà, tên ngõ, tên phố, quận huyện, tỉnh thành..."
                    className="w-full bg-[#F5F2EF]/40 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-mono font-bold text-[#1A1A1A] mb-1.5">
                    Đặt Mật khẩu truy cập: *
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Tối thiểu 6 ký tự bí mật"
                    className="w-full bg-[#F5F2EF]/40 border border-[#E5E1DA] text-xs py-3 px-4 focus:outline-none focus:border-[#EA580C] focus:bg-white rounded-full text-[#1A1A1A] font-mono"
                  />
                </div>
              </div>

              {authError && <p className="text-red-600 font-mono text-xs">{authError}</p>}
              {authSuccess && <p className="text-emerald-600 font-mono text-xs font-semibold">{authSuccess}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1A1A1A] hover:bg-[#EA580C] text-white uppercase font-mono tracking-widest text-[#10px] font-bold py-3.5 px-4 rounded-full transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2 disabled:bg-stone-400"
                id="btn-submit-register"
              >
                {loading ? 'Đang khởi tạo tài khoản...' : 'Đăng Ký Thành Viên Mới'}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
