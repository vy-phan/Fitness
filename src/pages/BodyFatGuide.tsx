import { Link } from 'react-router-dom';

const bodyFatLevels = [
  {
    percent: '5 - 9%',
    title: 'VẬN ĐỘNG VIÊN (SHREDDED)',
    description: 'Trạng thái khô mỡ tối đa, cơ bắp tách biệt rõ rệt, tĩnh mạch nổi rõ. Thường chỉ duy trì trong thời gian ngắn cho thi đấu.',
    image: '/bodyfat/8.webp',
    color: 'emerald',
    advice: 'Đây là mức độ cực đoan, cần theo dõi sức khỏe sát sao và bổ sung khoáng chất.'
  },
  {
    percent: '10 - 14%',
    title: 'CÂN ĐỐI (ATHLETIC)',
    description: 'Cơ bụng hiện rõ, cơ bắp săn chắc và có độ nét cao. Đây là mục tiêu lý tưởng của hầu hết những người tập Calisthenics.',
    image: '/bodyfat/14.webp',
    color: 'emerald',
    advice: 'Tiếp tục duy trì chế độ tập luyện đều đặn và dinh dưỡng cân bằng để giữ vững phong độ.'
  },
  {
    percent: '15 - 19%',
    title: 'BÌNH THƯỜNG (HEALTHY)',
    description: 'Thân hình gọn gàng, khỏe mạnh. Cơ bụng có thể thấy mờ hoặc khi gồng. Đây là mức mỡ bền vững và tốt cho sức khỏe lâu dài.',
    image: '/bodyfat/19.webp',
    color: 'cyan',
    advice: 'Phù hợp để tập trung vào việc tăng sức mạnh và thực hiện các kỹ năng khó.'
  },
  {
    percent: '20 - 24%',
    title: 'HƠI MÚP (SOFT)',
    description: 'Các đường nét cơ bắp bắt đầu bị che lấp bởi lớp mỡ dưới da. Có thể có chút mỡ thừa ở vùng bụng và hông.',
    image: '/bodyfat/24.webp',
    color: 'orange',
    advice: 'Nên bắt đầu chú ý đến việc kiểm soát calo nhẹ nhàng để tránh tăng mỡ quá mức.'
  },
  {
    percent: '25 - 29%',
    title: 'THỪA MỠ (OVERWEIGHT)',
    description: 'Mỡ bụng tích tụ rõ rệt, cơ bắp bị che phủ hoàn toàn. Thân hình trông tròn trịa và thiếu độ săn chắc.',
    image: '/bodyfat/29.webp',
    color: 'red',
    advice: 'Ưu tiên thâm hụt calo và Cardio kết hợp kháng lực để giảm mỡ hiệu quả.'
  },
  {
    percent: '30% +',
    title: 'BÉO PHÌ (OBESE)',
    description: 'Nguy cơ cao về các bệnh chuyển hóa. Mỡ nội tạng nhiều, ảnh hưởng trực tiếp đến khả năng vận động và hô hấp.',
    image: '/bodyfat/31.webp',
    color: 'red',
    advice: 'Cần một cuộc cách mạng về lối sống. Hãy bắt đầu từ việc đi bộ và cắt giảm đường/tinh bột xấu.'
  }
];

export default function BodyFatGuide() {
  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      {/* Hero Header */}
      <section className="bg-neutral-900 text-white pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-widest mb-6 italic">
            Cẩm nang hình thể
          </div>
          <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase leading-none mb-6">
            BẢN ĐỒ <br /> <span className="text-emerald-500">TỈ LỆ MỠ CƠ THỂ</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl font-medium leading-relaxed italic">
            Nhận diện chính xác trạng thái hiện tại của bạn thông qua hình ảnh trực quan và phân tích khoa học.
            Mọi hành trình vĩ đại đều bắt đầu từ việc biết mình đang đứng ở đâu.
          </p>
        </div>
      </section>

      {/* Guide Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 -translate-y-10">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
          {bodyFatLevels.map((level, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl md:rounded-[2.5rem] border border-neutral-200 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative h-40 md:h-72 overflow-hidden">
                <img
                  src={level.image}
                  alt={level.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute top-3 left-3 md:top-6 md:left-6">
                  <div className={`px-2.5 py-1 md:px-4 md:py-2 rounded-lg md:rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-neutral-100 font-black italic text-xs md:text-xl ${level.color === 'emerald' ? 'text-emerald-600' :
                    level.color === 'cyan' ? 'text-cyan-600' :
                      level.color === 'orange' ? 'text-orange-600' : 'text-red-600'
                    }`}>
                    {level.percent}
                  </div>
                </div>
              </div>

              <div className="p-4 md:p-8">
                <h3 className="text-sm md:text-xl font-black text-neutral-900 mb-2 md:mb-4 italic uppercase tracking-tight leading-tight md:leading-none">
                  {level.title}
                </h3>
                <p className="text-xs md:text-sm text-neutral-500 mb-4 md:mb-6 font-medium leading-relaxed">
                  {level.description}
                </p>

                <div className="pt-4 md:pt-6 border-t border-neutral-50">
                  <div className="flex items-start gap-2 md:gap-3">
                    <div className={`p-1.5 rounded-lg ${level.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                      level.color === 'cyan' ? 'bg-cyan-50 text-cyan-600' :
                        level.color === 'orange' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                      }`}>
                      <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    </div>
                    <p className="text-[11px] md:text-xs font-bold text-neutral-400 italic leading-snug">
                      <span className="text-neutral-900 block mb-1">Lời khuyên:</span>
                      {level.advice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 mt-10">
        <div className="bg-neutral-900 rounded-[3rem] p-8 lg:p-16 text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>

          <h2 className="text-3xl lg:text-5xl font-black text-white italic tracking-tighter uppercase mb-6 relative z-10">
            BẠN ĐANG Ở MỨC ĐỘ NÀO?
          </h2>
          <p className="text-neutral-400 mb-10 text-lg max-w-xl mx-auto font-medium relative z-10">
            Nếu vẫn còn đang phân vân, hãy để công cụ phân tích  của chúng tôi chuẩn đoán chính xác các chỉ số cơ thể cho bạn.
          </p>

          <Link
            to="/onboarding"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-emerald-500 hover:bg-white hover:text-emerald-600 text-white font-black text-xl italic transition-all duration-500 shadow-xl shadow-emerald-500/20 transform active:scale-95 group relative z-10"
          >
            KIỂM TRA NGAY
            <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
