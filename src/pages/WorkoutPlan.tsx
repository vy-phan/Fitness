import { useEffect, useState } from 'react';
import { calisthenicsPlan } from '../data/workouts';
import type { WorkoutDay } from '../data/workouts';

const WorkoutPlan = () => {
  const [results, setResults] = useState<any>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    const savedResults = localStorage.getItem('fitnessResults');
    if (savedResults) {
      setResults(JSON.parse(savedResults));
    }
  }, []);

  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeVideo]);

  const getYoutubeEmbedUrl = (url: string) => {
    try {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
    } catch (e) {
      return url;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Full body': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'Phì đại cơ': return 'bg-cyan-50 text-cyan-600 border-cyan-200';
      case 'Sức mạnh': return 'bg-red-50 text-red-600 border-red-200';
      case 'Kỹ năng': return 'bg-purple-50 text-purple-600 border-purple-200';
      case 'Phục hồi': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'Sức bền': return 'bg-orange-50 text-orange-600 border-orange-200';
      default: return 'bg-neutral-100 text-neutral-500 border-neutral-200';
    }
  };

  return (
    <>
      {/* Video Modal - True fixed overlay */}
      {activeVideo && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-neutral-900/90 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setActiveVideo(null)}
        >
          <div 
            className="relative w-full max-w-5xl aspect-video bg-black rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_-12px_rgba(16,185,129,0.4)] border border-emerald-500/20 animate-in zoom-in-95 duration-300"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 z-20 p-3 bg-white/10 hover:bg-red-500 text-white rounded-2xl transition-all hover:rotate-90 active:scale-90 border border-white/10 backdrop-blur-md"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <iframe
              className="w-full h-full"
              src={getYoutubeEmbedUrl(activeVideo)}
              title="Exercise Tutorial"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      <div className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full animate-reveal">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-neutral-900 mb-4 italic tracking-tighter uppercase">LỊCH <span className="text-emerald-600">TẬP LUYỆN</span> CỦA BẠN</h1>
          <p className="text-neutral-500 text-lg max-w-2xl font-medium">Chương trình này được thiết kế dựa trên thể trạng của bạn. Tập trung vào kỹ thuật và sự kiên trì để đạt kết quả tốt nhất.</p>
        </div>

        {results && (
          <div className="bg-white border border-neutral-200 rounded-[2.5rem] p-8 lg:p-10 mb-8 shadow-xl flex flex-col md:flex-row gap-8 items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full"></div>
            <div className="relative z-10 flex-1">
              <div className="inline-flex px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest mb-3 border border-emerald-100 italic">Mục tiêu hằng ngày</div>
              <h2 className="text-2xl font-black text-neutral-900 mb-2 italic tracking-tighter uppercase">CHỈ SỐ DINH DƯỠNG</h2>
              <p className="text-sm text-neutral-500 font-medium">Lượng calo cần nạp: <span className="text-emerald-600 font-black">{results.targetCalories.toLocaleString()} KCAL</span></p>
            </div>
            <div className="relative z-10 flex gap-4 w-full md:w-auto">
              <div className="flex-1 md:flex-none p-6 rounded-3xl bg-neutral-900 text-center min-w-[120px] shadow-lg shadow-black/10">
                <p className="text-[10px] text-neutral-400 font-black mb-1 uppercase tracking-widest italic">PROTEIN</p>
                <p className="text-3xl font-black text-emerald-400 font-mono italic">{results.protein}g</p>
              </div>
              <div className="flex-1 md:flex-none p-6 rounded-[2rem] bg-neutral-50 border border-neutral-200 text-center min-w-[120px]">
                <p className="text-[10px] text-neutral-400 font-black mb-1 uppercase tracking-widest italic">CARBS</p>
                <p className="text-3xl font-black text-neutral-900 font-mono italic">{results.carbs}g</p>
              </div>
              <div className="flex-1 md:flex-none p-6 rounded-[2rem] bg-neutral-50 border border-neutral-200 text-center min-w-[120px]">
                <p className="text-[10px] text-neutral-400 font-black mb-1 uppercase tracking-widest italic">FATS</p>
                <p className="text-3xl font-black text-neutral-900 font-mono italic">{results.fats}g</p>
              </div>
            </div>
          </div>
        )}

        {/* Training & Nutrition Advice Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-emerald-50 border border-emerald-100 rounded-[2.5rem] p-8 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-black text-neutral-900 italic tracking-tighter uppercase">TẦN SUẤT & THỜI GIAN</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0"></div>
                <p className="text-sm text-neutral-600 font-medium">Tập <strong className="text-emerald-600 font-black">3 - 4 buổi / tuần</strong>, cách ngày để cơ bắp có thời gian phục hồi và phát triển.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0"></div>
                <p className="text-sm text-neutral-600 font-medium"><strong className="text-emerald-600 font-black">Sáng hoặc Chiều?</strong> Hãy chọn lúc bạn sung mãn nhất. Sáng sớm giúp tăng trao đổi chất, chiều tối giúp tối ưu sức mạnh cơ bắp.</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-100 rounded-[2.5rem] p-8 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-200">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <h3 className="text-xl font-black text-neutral-900 italic tracking-tighter uppercase">DINH DƯỠNG CỐT LÕI</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0"></div>
                <p className="text-sm text-neutral-600 font-medium"><strong className="text-orange-600 font-black">Tuyệt đối không nhịn đói.</strong> Cơ thể cần năng lượng để tập luyện. Nhịn đói sẽ làm mất cơ bắp thay vì mỡ.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0"></div>
                <p className="text-sm text-neutral-600 font-medium"><strong className="text-orange-600 font-black">Quy tắc 200-300 KCAL:</strong> Hãy ăn ít hơn mức duy trì khoảng 200-300 calo để giảm mỡ bền vững mà không bị kiệt sức.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {calisthenicsPlan.map((day: WorkoutDay, idx: number) => (
            <div key={idx} className="bg-white rounded-[3rem] border border-neutral-200 overflow-hidden shadow-lg hover:border-emerald-200 transition-all group">
              <div className="p-8 lg:p-10 border-b border-neutral-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-neutral-50/50">
                <div className="flex items-center gap-6">
                  <div className="h-16 w-16 rounded-[2rem] bg-neutral-900 flex items-center justify-center text-white text-xl font-black italic shadow-lg shadow-black/10 rotate-[-5deg]">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <p className="text-emerald-600 font-black tracking-widest text-xs uppercase italic">{day.day}</p>
                      <span className={`px-3 py-0.5 text-[10px] font-black rounded-full border italic uppercase tracking-widest ${getTypeColor(day.type)}`}>
                        {day.type}
                      </span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-black text-neutral-900 italic tracking-tighter uppercase">{day.title}</h3>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-white border border-neutral-200 rounded-2xl shadow-sm">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <p className="text-xs font-black text-neutral-500 uppercase tracking-widest italic">3 Buổi / Tuần</p>
                </div>
              </div>

              <div className="p-4 lg:p-10">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-neutral-200 rounded-2xl overflow-hidden">
                    <thead>
                      <tr className="bg-neutral-900 border-b border-neutral-200">
                        <th className="px-4 py-4 text-left text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] italic border-r border-neutral-800">Bài Tập</th>
                        <th className="px-4 py-4 text-center text-[10px] font-black text-white uppercase tracking-[0.2em] italic border-r border-neutral-800">Sets</th>
                        <th className="px-4 py-4 text-center text-[10px] font-black text-white uppercase tracking-[0.2em] italic border-r border-neutral-800">Reps</th>
                        <th className="px-4 py-4 text-left text-[10px] font-black text-white uppercase tracking-[0.2em] italic border-r border-neutral-800">Lưu ý</th>
                        <th className="px-4 py-4 text-center text-[10px] font-black text-white uppercase tracking-[0.2em] italic">Hướng dẫn</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-600">
                      {day.exercises.map((ex, i) => (
                        <tr key={i} className="group/row hover:bg-neutral-50/80 transition-colors">
                          <td className="px-4 py-5 border-r border-neutral-600">
                            <p className="font-black text-neutral-900 italic tracking-tight">{ex.name}</p>
                          </td>
                          <td className="px-4 py-5 text-center border-r border-neutral-600">
                            <span className="font-mono font-bold text-neutral-500 group-hover/row:text-emerald-600 transition-colors">{ex.sets}</span>
                          </td>
                          <td className="px-4 py-5 text-center border-r border-neutral-600">
                            <span className="px-3 py-1 rounded-lg bg-neutral-100 text-neutral-900 font-mono font-black text-sm whitespace-nowrap">{ex.reps}</span>
                          </td>
                          <td className="px-4 py-5 border-r border-neutral-600">
                            <p className="text-xs text-neutral-500 font-medium italic max-w-xs leading-relaxed">{ex.notes || "—"}</p>
                          </td>
                          <td className="px-4 py-5 text-center">
                            <button
                              onClick={() => setActiveVideo(ex.youtubeUrl)}
                              className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-600 hover:text-neutral-900 transition-colors uppercase tracking-widest italic group/link cursor-pointer"
                            >
                              Click
                              <svg className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><path d="M15 3h6v6" /><path d="M10 14 21 3" /></svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recovery/Off Day Card */}
        <div className="mt-12 p-10 bg-neutral-50 rounded-[3rem] border border-dashed border-neutral-300 flex flex-col items-center text-center">
          <div className="h-20 w-20 rounded-[2.5rem] bg-white flex items-center justify-center text-neutral-400 mb-6 shadow-sm">
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
          </div>
          <h3 className="text-2xl font-black text-neutral-900 italic tracking-tighter uppercase mb-2">NGÀY NGHỈ PHỤC HỒI</h3>
          <p className="text-neutral-500 max-w-lg font-medium mb-8">Nghỉ ngơi là lúc cơ bắp phát triển. Hãy đảm bảo ngủ đủ 7-8 tiếng và uống đủ nước.</p>
          
          <button
            onClick={() => window.location.href = '/creators'}
            className="group px-8 py-4 rounded-2xl bg-white border border-neutral-200 text-neutral-900 font-black italic uppercase tracking-tighter hover:border-red-500 hover:text-red-600 transition-all flex items-center gap-3 shadow-sm hover:shadow-xl hover:shadow-red-500/5 active:scale-95"
          >
            Danh sách YouTuber nên theo dõi
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
          </button>
        </div>
      </div>
    </>
  );
};

export default WorkoutPlan;
