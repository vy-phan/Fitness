import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section - Super Modern & Premium */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4"></div>

        <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="flex flex-col animate-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-50 text-emerald-600 text-sm font-bold mb-8 border border-emerald-100/50 w-fit shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Nền tảng Calisthenics #1 Việt Nam
            </div>

            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-neutral-900 leading-[0.95] mb-8">
              BỨT PHÁ <br />
              <span className="text-gradient">GIỚI HẠN</span>
            </h1>

            <p className="text-xl text-neutral-500 max-w-xl mb-12 leading-relaxed font-medium">
              Làm chủ trọng lượng cơ thể với lộ trình khoa học. Từ người mới bắt đầu đến trình độ nâng cao, chúng tôi đồng hành cùng bạn chinh phục mọi mục tiêu. <span className="text-emerald-600 font-bold underline decoration-emerald-200 underline-offset-4">Hoàn toàn miễn phí.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                to="/onboarding"
                className="px-10 py-5 rounded-2xl bg-neutral-900 text-white font-black text-lg transition-all duration-300 shadow-2xl shadow-neutral-900/20 hover:bg-emerald-600 hover:shadow-emerald-500/40 hover:-translate-y-1 flex items-center justify-center gap-3 group"
              >
                Bắt đầu hành trình
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-2"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
              <div className="flex items-center gap-4 px-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`h-10 w-10 rounded-full border-2 border-white bg-neutral-200 flex items-center justify-center text-[10px] font-bold overflow-hidden shadow-sm`}>
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-neutral-900">10k+ Học viên</p>
                  <p className="text-xs text-neutral-400 font-medium font-sans">Đang luyện tập hằng ngày</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative animate-reveal" style={{ animationDelay: '200ms' }}>
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-[12px] border-white rotate-2 hover:rotate-0 transition-transform duration-700">
              <img
                src="/home/calisthenics_hero.webp"
                alt="Calisthenics Professional"
                className="w-full object-cover aspect-[4/5] scale-110 hover:scale-100 transition-transform duration-1000"
              />
            </div>
            {/* Floating Achievement Card */}
            <div className="absolute -bottom-6 -left-12 lg:-left-20 glass-card p-6 rounded-3xl shadow-xl z-20 animate-float">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                </div>
                <div>
                  <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">Thành tích mới</p>
                  <p className="text-lg font-black text-neutral-900">Chuẩn Form 100%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Bài tập', val: '50+' },
              { label: 'Thực phẩm', val: '200+' },
              { label: 'Học viên', val: '10k+' },
              { label: 'Đánh giá 5*', val: '4.9' },
            ].map((stat, i) => (
              <div key={i} className="text-center group p-8 rounded-3xl hover:bg-neutral-50 transition-colors">
                <p className="text-4xl md:text-5xl font-black text-neutral-900 mb-2 group-hover:text-emerald-600 transition-colors italic tracking-tighter">{stat.val}</p>
                <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beginner Focus Section */}
      <section className="py-32 relative overflow-hidden bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-3xl overflow-hidden shadow-lg shadow-black/5 hover:scale-[1.02] transition-transform">
                  <img src="/home/calisthenics_beginner_training.webp" alt="Training" className="aspect-[4/5] object-cover" />
                </div>
                <div className="h-32 bg-emerald-500 rounded-3xl flex items-center justify-center text-white font-black text-3xl">LITE</div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-cyan-500 rounded-3xl flex items-center justify-center text-white font-black text-3xl">PULL</div>
                <div className="rounded-3xl overflow-hidden shadow-lg shadow-black/5 hover:scale-[1.02] transition-transform">
                  <img src="/home/calisthenics_nutrition.webp" alt="Nutrition" className="aspect-[4/5] object-cover" />
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-6xl font-black text-neutral-900 mb-8 leading-tight">
              Bắt đầu từ số <br /> <span className="text-emerald-500 italic">KHÔNG</span> tròn trĩnh?
            </h2>
            <p className="text-lg text-neutral-500 mb-10 leading-relaxed font-medium">
              Bạn chưa từng hít xà? Bạn lo lắng về cân nặng? Đừng lo lắng. <span className="text-neutral-900 font-bold">CaliFit</span> được thiết kế đặc biệt cho những người mới bắt đầu. Chúng tôi cung cấp các bài tập bổ trợ (regressions) để bạn xây dựng sức mạnh nền tảng một cách an toàn nhất.
            </p>
            <ul className="space-y-6 mb-12">
              {[
                'Lộ trình cá nhân hóa dựa trên BMI',
                'Hệ thống chẩn đoán "Skinny-fat"',
                'Lịch tập 7 ngày chi tiết',
                'Thực đơn dinh dưỡng giàu Protein'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-neutral-900 font-bold group">
                  <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/onboarding"
              className="inline-flex items-center gap-2 text-emerald-600 font-black text-lg border-b-4 border-emerald-100 hover:border-emerald-500 pb-2 transition-all"
            >
              Tìm hiểu trình độ của bạn ngay
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-32 bg-neutral-900 text-white relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_70%)]"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-24">
          <h1 className="text-4xl md:text-6xl font-black mb-6 italic tracking-tighter">HÀNH TRÌNH 3 BƯỚC</h1>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-medium">Đơn giản hóa việc tập luyện của bạn với phương pháp tiếp cận dựa trên dữ liệu.</p>
        </div>

        <div className="max-w-2xl mx-auto px-6 space-y-24 relative z-10">
          {[
            {
              num: '01',
              title: 'Cung cấp thông số',
              desc: 'Chúng tôi tính toán BMI và xác định loại cơ thể của bạn để đưa ra lời khuyên chính xác nhất.',
              color: 'emerald'
            },
            {
              num: '02',
              title: 'Nhận kế hoạch tập',
              desc: 'Thử thách Calisthenics 7 ngày mỗi tuần được thiết kế cho từng nhóm cơ chuyên biệt.',
              color: 'white'
            },
            {
              num: '03',
              title: 'Tối ưu dinh dưỡng',
              desc: 'Hệ thống macro chuẩn xác giúp bạn xây dựng cơ bắp mà không tích mỡ thừa.',
              color: 'cyan'
            }
          ].map((step, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-8 items-start group">
              <span className={`text-7xl font-black italic tracking-tighter ${step.color === 'emerald' ? 'text-emerald-500' : step.color === 'cyan' ? 'text-cyan-500' : 'text-neutral-700 group-hover:text-white'} transition-colors duration-500`}>{step.num}</span>
              <div>
                <h3 className="text-2xl font-black mb-4 group-hover:translate-x-2 transition-transform duration-300">{step.title}</h3>
                <p className="text-neutral-400 leading-relaxed font-medium">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section - Ultra Modern */}
      <section className="py-40 bg-white relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 rounded-l-[100px] -z-10 translate-x-1/4"></div>
        <div className="absolute top-1/2 left-0 w-32 h-32 bg-cyan-500/10 blur-3xl rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 text-white text-xs font-black uppercase tracking-widest mb-8">
                Hành động ngay hôm nay
              </div>
              <h2 className="text-5xl md:text-8xl font-black text-neutral-900 leading-[0.9] mb-8">
                SẴN SÀNG <br />
                <span className="text-emerald-500 italic">THAY ĐỔI?</span>
              </h2>
              <p className="text-xl text-neutral-500 font-medium max-w-lg mb-12 leading-relaxed">
                Đừng đợi đến thứ Hai. Đừng đợi đến tháng sau. Hành trình vạn dặm bắt đầu từ bước chân đầu tiên trên mặt đất. 
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/onboarding"
                  className="px-10 py-6 rounded-[2rem] bg-emerald-500 text-white font-black text-xl hover:bg-neutral-900 transition-all duration-500 shadow-xl shadow-emerald-500/20 hover:shadow-black/20 flex items-center justify-center gap-3 group"
                >
                  BẮT ĐẦU NGAY
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-2 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </Link>
                <Link
                  to="/plan"
                  className="px-10 py-6 rounded-[2rem] bg-white border-2 border-neutral-100 text-neutral-900 font-bold text-xl hover:border-emerald-500 transition-all duration-300 flex items-center justify-center"
                >
                  Xem lịch tập
                </Link>
              </div>
            </div>

            <div className="flex-1 relative w-full max-w-md lg:max-w-none">
              {/* Decorative Glass Card */}
              <div className="relative bg-white rounded-[3rem] p-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] border border-neutral-100 overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full transition-all group-hover:scale-150 duration-700"></div>
                
                <div className="relative z-10 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="h-14 w-14 rounded-2xl bg-neutral-900 flex items-center justify-center text-white shadow-xl shadow-black/10">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    </div>
                    <span className="px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-100 italic">Hệ thống AI Calisthenics</span>
                  </div>
                  
                  <div>
                    <h3 className="text-3xl font-black text-neutral-900 mb-2">Miễn phí trọn đời</h3>
                    <p className="text-neutral-400 font-medium">Không phí ẩn. Không yêu cầu thẻ tín dụng. Chỉ cần sự quyết tâm của bạn.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-50">
                    <div>
                      <p className="text-2xl font-black text-neutral-900 tracking-tighter">100%</p>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Hiệu quả</p>
                    </div>
                    <div>
                      <p className="text-2xl font-black text-neutral-900 tracking-tighter">30k+</p>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Tương tác</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                       {[1,2,3].map(i => <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-neutral-100 flex items-center justify-center text-[8px] font-bold overflow-hidden shadow-sm items-center justify-center"><img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="user" /></div>)}
                    </div>
                    <p className="text-xs font-bold text-neutral-400">Gia nhập cùng 10,000+ người khác</p>
                  </div>
                </div>
              </div>
              
              {/* Secondary Floating Element */}
              <div className="absolute -top-10 -right-10 hidden lg:block p-6 glass-card rounded-3xl shadow-2xl animate-float border border-white/50 z-20">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-emerald-500 animate-pulse flex items-center justify-center text-white">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <p className="text-sm font-black text-neutral-900">Mục tiêu hôm nay: Đã đạt</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
