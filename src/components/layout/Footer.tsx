import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-neutral-200 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        {/* Đã chỉnh grid-cols-lg từ 5 xuống 4 để phù hợp với 3 cột nội dung */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Section - Chiếm 2 cột trên màn hình lớn */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-neutral-900 flex items-center gap-2 mb-6">
              <span className="h-3 w-3 rounded-full bg-emerald-500"></span>
              Cali<span className="text-emerald-600">Fit</span>
            </Link>
            <p className="text-neutral-500 text-base leading-relaxed max-w-sm mb-8">
              Nền tảng Calisthenics hàng đầu Việt Nam. Chúng tôi giúp bạn làm chủ trọng lượng cơ thể và đạt được vóc dáng mơ ước thông qua các bài tập khoa học và dinh dưỡng chuẩn xác.
            </p>
          </div>

          {/* Quick Links - Cột 3 */}
          <div>
            <h3 className="font-bold text-neutral-900 mb-6 font-sans">Sản phẩm</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/onboarding" className="text-neutral-500 hover:text-emerald-600 transition-colors">Đánh giá cơ thể</Link></li>
              <li><Link to="/plan" className="text-neutral-500 hover:text-emerald-600 transition-colors">Lịch tập cá nhân</Link></li>
              <li><Link to="/nutrition" className="text-neutral-500 hover:text-emerald-600 transition-colors">Dinh dưỡng</Link></li>
              <li><Link to="/body-fat" className="text-neutral-500 hover:text-emerald-600 transition-colors">Hướng dẫn Body Fat</Link></li>
              <li><Link to="/creators" className="text-neutral-500 hover:text-emerald-600 transition-colors">Theo dõi Creators</Link></li>
            </ul>
          </div>

          {/* Company - Cột 4 */}
          <div>
            <h3 className="font-bold text-neutral-900 mb-6 font-sans">Thông tin</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-neutral-500 hover:text-emerald-600 transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-emerald-600 transition-colors">Cộng đồng</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-emerald-600 transition-colors">Điều khoản dịch vụ</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-emerald-600 transition-colors">Chính sách bảo mật</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-400 font-medium">
          <p>© {currentYear} CaliFit. Thuộc sở hữu bởi đội ngũ CaliFit Việt Nam.</p>
          <div className="flex gap-8">
            <span className="flex items-center gap-1.5 cursor-help hover:text-neutral-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Hệ thống ổn định
            </span>
            <span className="flex items-center gap-1.5">
              VN | Tiếng Việt
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;