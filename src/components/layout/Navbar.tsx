import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Phân tích cơ thể', path: '/onboarding' },
    { name: 'Bản đồ mỡ cơ thể', path: '/body-fat' },
    { name: 'Lịch tập luyện', path: '/plan' },
    { name: 'Chế độ ăn', path: '/nutrition' },
    { name: 'YouTuber', path: '/creators' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${scrolled || mobileOpen
        ? 'py-3 bg-white border-b border-neutral-100 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.05)]'
        : 'py-5 bg-white lg:bg-transparent border-b border-neutral-100 lg:border-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
            <svg
              className="h-6 w-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight leading-none text-neutral-900">
              CALI<span className="text-emerald-500">FIT</span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">Premium</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1 bg-neutral-100/50 p-1.5 rounded-2xl border border-neutral-200/50 backdrop-blur-md">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-5 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${isActive
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-900 hover:bg-white/50'
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            to="/onboarding"
            className="px-6 py-2.5 rounded-xl bg-neutral-900 text-white text-sm font-bold hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 transform active:scale-95"
          >
            Bắt đầu ngay
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden relative z-[110] h-10 w-10 flex items-center justify-center rounded-xl bg-neutral-100/80 backdrop-blur-md border border-neutral-200 transition-all active:scale-90"
          aria-label="Menu"
        >
          <div className="w-5 h-5 flex flex-col justify-center gap-1.5">
            <span
              className={`h-0.5 w-full bg-neutral-900 rounded-full transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''
                }`}
            ></span>
            <span
              className={`h-0.5 w-full bg-neutral-900 rounded-full transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-0' : ''
                }`}
            ></span>
            <span
              className={`h-0.5 w-full bg-neutral-900 rounded-full transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
            ></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[100] lg:hidden bg-white px-6 pt-24 pb-12 transition-all duration-500 ease-in-out ${mobileOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-10'
          }`}
      >
        <div className="absolute inset-0 z-[-1] bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.08),transparent_50%)]"></div>

        <div className="flex flex-col gap-2">
          {links.map((link, i) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 transform ${isActive
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-600 scale-[1.02]'
                  : 'bg-neutral-50 border-neutral-100 text-neutral-900 hover:bg-neutral-100 translate-x-0'
                  }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <span className="text-lg font-bold">{link.name}</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'translate-x-0' : '-translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`}
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 pt-8 border-t border-neutral-100">
          <Link
            to="/onboarding"
            onClick={() => setMobileOpen(false)}
            className="w-full h-16 flex items-center justify-center rounded-2xl bg-emerald-500 text-white text-lg font-black shadow-xl shadow-emerald-500/20 active:scale-95 transition-all"
          >
            BẮT ĐẦU NGAY
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
