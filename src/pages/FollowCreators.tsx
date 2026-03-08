const creators = [
  {
    name: "Dan Fitness Lịch Tập",
    handle: "@danfitnesslichtap",
    url: "https://www.youtube.com/@danfitnesslichtap",
    description: "Chuyên về các lịch tập Calisthenics bài bản, khoa học cho người Việt.",
    tags: ["Gym", "Calisthenics", "Lịch tập"],
    avatar: "https://i.pravatar.cc/150?u=danfitness"
  },
  {
    name: "Hào SW",
    handle: "@HaoSW",
    url: "https://www.youtube.com/@HaoSW",
    description: "Cảm hứng và kỹ thuật Street Workout đỉnh cao.",
    tags: ["Street Workout", "Skills", "Motivation"],
    avatar: "https://i.pravatar.cc/150?u=haosw"
  },
  {
    name: "Shredan",
    handle: "@shredan72",
    url: "https://www.youtube.com/@shredan72",
    description: "Hướng dẫn tập luyện Full Body và các bài tập tại nhà hiệu quả.",
    tags: ["At Home", "Bodyweight", "Full Body"],
    avatar: "https://i.pravatar.cc/150?u=shredan"
  },
  {
    name: "Cường X Vlog",
    handle: "@CuongXVlog",
    url: "https://www.youtube.com/@CuongXVlog",
    description: "Chia sẻ kinh nghiệm tập luyện thực tế và lối sống lành mạnh.",
    tags: ["Vlog", "Fitness Life", "Workout"],
    avatar: "https://i.pravatar.cc/150?u=cuongxvlog"
  }
];

const FollowCreators = () => {
  return (
    <div className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full animate-reveal">
      <div className="mb-12 text-center">
        <div className="inline-flex px-4 py-2 rounded-full bg-red-50 text-red-600 text-xs font-black uppercase tracking-widest mb-4 border border-red-100">
          Cộng đồng Fitness Việt
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-neutral-900 mb-4 italic tracking-tighter uppercase leading-tight">
          YOUTUBERS <br /> <span className="text-red-600">NÊN THEO DÕI</span>
        </h1>
        <p className="text-neutral-500 text-lg max-w-2xl mx-auto font-medium">
          Học hỏi kiến thức chuẩn xác từ các chuyên gia Calisthenics và Fitness hàng đầu tại Việt Nam.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {creators.map((creator, idx) => (
          <a
            key={idx}
            href={creator.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border border-neutral-200 rounded-[3rem] p-8 flex items-center gap-8 transition-all hover:border-red-500 hover:shadow-2xl hover:shadow-red-500/10 active:scale-[0.98]"
          >
            <div className="relative">
              <div className="h-24 w-24 rounded-[2rem] overflow-hidden border-4 border-neutral-50 shadow-lg group-hover:border-red-500/20 transition-all duration-500">
                <img src={creator.avatar} alt={creator.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="absolute -bottom-2 -right-2 h-10 w-10 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                {creator.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-black text-neutral-400 uppercase tracking-widest bg-neutral-50 px-2 py-0.5 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-black text-neutral-900 italic tracking-tighter uppercase mb-1">
                {creator.name}
              </h3>
              <p className="text-xs font-bold text-red-600 mb-3 tracking-widest">{creator.handle}</p>
              <p className="text-sm text-neutral-500 font-medium leading-relaxed italic">
                {creator.description}
              </p>
            </div>

            <div className="hidden sm:flex h-12 w-12 rounded-2xl bg-neutral-50 items-center justify-center text-neutral-300 group-hover:bg-red-50 group-hover:text-red-600 transition-all">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-16 p-10 bg-neutral-900 rounded-[3rem] text-center relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full"></div>
        <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl font-black text-white italic tracking-tighter uppercase mb-4">
            KHÔNG CHỈ TẬP LUYỆN, HÃY HỌC HỎI
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto font-medium">
            Việc theo dõi các kênh Youtube uy tín sẽ giúp bạn nắm bắt kỹ thuật đúng, tránh chấn thương và giữ vững động lực trên hành trình chinh phục hình thể.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FollowCreators;
