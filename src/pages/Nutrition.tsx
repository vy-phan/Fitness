import { nutritionData } from '../data/nutritionData';

const Nutrition = () => {
  return (
    <div className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full animate-reveal">
      <div className="mb-16">
        <h2 className="text-emerald-500 font-black tracking-widest text-sm uppercase mb-4">Dinh dưỡng chuẩn Cali</h2>
        <h1 className="text-5xl md:text-7xl font-black text-neutral-900 mb-6 leading-tight">
          CHẾ ĐỘ DINH DƯỠNG <br /> <span className="text-gradient font-italic italic">THỨC ĂN NÊN ĂN</span>
        </h1>
        <p className="text-neutral-500 text-lg max-w-2xl font-medium leading-relaxed">
          Tập trung vào các nguồn thực phẩm giàu Protein và Đạm phù hợp với khẩu vị người Việt. Calisthenics yêu cầu cơ bắp nạc, hãy ưu tiên các thực phẩm này trong thực đơn hàng ngày.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {nutritionData.map((cat, idx) => (
          <div key={idx} className="flex flex-col gap-8">
            <div className="flex items-end justify-between border-b-4 border-neutral-100 pb-4">
              <div>
                <h2 className={`text-3xl font-black ${cat.color} mb-1 italic tracking-tighter`}>{cat.title}</h2>
                <p className="text-neutral-400 font-bold text-sm">{cat.desc}</p>
              </div>
              <span className="text-4xl font-black text-neutral-100">0{idx + 1}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cat.foods.map((food, i) => (
                <div key={i} className="group relative bg-white rounded-[2.5rem] p-6 shadow-xl shadow-black/5 border border-neutral-100 hover:border-emerald-300 hover:shadow-emerald-500/10 transition-all duration-500 overflow-hidden">
                  {/* Food Image Container */}
                  <div className="relative h-40 w-full mb-6 rounded-3xl overflow-hidden bg-neutral-100">
                    <img
                      src={food.image}
                      alt={food.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-black text-neutral-900 shadow-sm border border-white/20">
                      {food.amount}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-xl font-black text-neutral-900 mb-4 group-hover:text-emerald-600 transition-colors uppercase italic tracking-tighter">
                      {food.name}
                    </h3>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                        <p className="text-[9px] text-emerald-600/60 font-black uppercase tracking-widest mb-1">PROTEIN</p>
                        <p className="text-lg font-black text-emerald-600 tracking-tighter">{food.protein}</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-neutral-50 border border-neutral-100 text-center">
                        <p className="text-[9px] text-neutral-400 font-black uppercase tracking-widest mb-1">CARBS</p>
                        <p className="text-lg font-black text-neutral-900 tracking-tighter">{food.carbs}</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-neutral-50 border border-neutral-100 text-center">
                        <p className="text-[9px] text-neutral-400 font-black uppercase tracking-widest mb-1">KCAL</p>
                        <p className="text-lg font-black text-neutral-400 tracking-tighter">{food.calories}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Hydration Reminder - Modern UI */}
      <div className="mt-24 p-12 rounded-[4rem] bg-neutral-900 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 blur-[100px] rounded-full"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-4xl font-black mb-4 italic tracking-tighter text-cyan-400 underline decoration-cyan-900 underline-offset-8 decoration-4">Nước là sự sống</h3>
            <p className="text-neutral-400 font-medium leading-relaxed max-w-xl">
              Đừng quên uống ít nhất 3.5 - 4 lít nước mỗi ngày để bôi trơn khớp và hỗ trợ quá trình trao đổi chất diễn ra mạnh mẽ hơn khi tập luyện.
            </p>
          </div>
          <div className="w-full md:w-auto flex flex-col items-center">
            <div className="h-40 w-40 rounded-full border-8 border-cyan-500/10 flex items-center justify-center relative shadow-2xl shadow-cyan-500/20">
              <div className="absolute inset-4 rounded-full border-4 border-cyan-500/30 border-dashed animate-spin"></div>
              <p className="text-3xl font-black italic tracking-tighter">75%</p>
            </div>
            <p className="mt-4 text-xs font-bold text-neutral-500 uppercase tracking-widest">Đã uống 3L / 4L</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
