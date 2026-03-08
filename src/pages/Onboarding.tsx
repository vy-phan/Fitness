import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateFitness } from '../utils/fitnessCalculations';

type Step = 'metrics' | 'bodyType' | 'skinnyFatSpecs' | 'fitnessGoal' | 'results';

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('metrics');

  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('21');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [isSkinnyFat, setIsSkinnyFat] = useState<boolean | null>(null);
  const [waist, setWaist] = useState('');
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('maintain');
  const [activityLevel, setActivityLevel] = useState<'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'>('moderate');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleNextToBodyType = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    const ageNum = parseInt(age);
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    if (!age || ageNum < 10 || ageNum > 100) newErrors.age = 'Tuổi từ 10-100';
    if (!height || heightNum < 100 || heightNum > 250) newErrors.height = 'Chiều cao từ 100-250cm';
    if (!weight || weightNum < 30 || weightNum > 300) newErrors.weight = 'Cân nặng từ 30-300kg';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStep('bodyType');
  };

  const handleNextFromBodyType = () => {
    if (isSkinnyFat === true) {
      setStep('skinnyFatSpecs');
    } else {
      setStep('fitnessGoal');
    }
  };

  const handleNextToGoal = () => {
    setStep('fitnessGoal');
  };

  const calculateResults = () => {
    setStep('results');
  };

  const results = calculateFitness({
    height: parseFloat(height),
    weight: parseFloat(weight),
    age: parseInt(age),
    gender,
    activityLevel,
    goal,
    isSkinnyFat,
    waist: waist ? parseFloat(waist) : undefined
  });

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 pb-24">
      <div className="w-full max-w-xl">
        <div className="mb-8 flex justify-center items-center gap-4">
          <div className={`h-2 flex-1 rounded-full ${['metrics', 'bodyType', 'skinnyFatSpecs', 'fitnessGoal', 'results'].includes(step) ? 'bg-emerald-500' : 'bg-neutral-200'}`}></div>
          <div className={`h-2 flex-1 rounded-full ${['bodyType', 'skinnyFatSpecs', 'fitnessGoal', 'results'].includes(step) ? 'bg-emerald-500' : 'bg-neutral-200'}`}></div>
          <div className={`h-2 flex-1 rounded-full ${['skinnyFatSpecs', 'fitnessGoal', 'results'].includes(step) ? 'bg-emerald-500' : 'bg-neutral-200'}`}></div>
          <div className={`h-2 flex-1 rounded-full ${['fitnessGoal', 'results'].includes(step) ? 'bg-emerald-500' : 'bg-neutral-200'}`}></div>
        </div>

        {step === 'metrics' && (
          <div className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-xl animate-reveal">
            <h2 className="text-3xl font-bold text-neutral-900 mb-2 italic tracking-tighter uppercase">01. Hãy bắt đầu nào</h2>
            <p className="text-neutral-500 mb-8 font-medium">Nhập thông số cơ thể để chúng tôi thiết kế hành trình cho bạn.</p>

            <form onSubmit={handleNextToBodyType} className="space-y-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-4 rounded-xl border ${gender === 'male' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-neutral-200 bg-neutral-50 text-neutral-500'} font-black italic tracking-widest transition-all`}
                >
                  NAM
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-4 rounded-xl border ${gender === 'female' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-neutral-200 bg-neutral-50 text-neutral-500'} font-black italic tracking-widest transition-all`}
                >
                  NỮ
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 mb-2 uppercase tracking-widest italic leading-none">Tuổi</label>
                  <input
                    type="number"
                    required
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                      if (errors.age) setErrors({ ...errors, age: '' });
                    }}
                    className={`w-full bg-neutral-50 border ${errors.age ? 'border-red-500 ring-1 ring-red-500' : 'border-neutral-200'} rounded-xl px-4 py-4 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-emerald-500 transition-all font-mono text-lg font-bold`}
                    placeholder="21"
                  />
                  {errors.age && <p className="text-[10px] text-red-500 mt-1 font-bold italic">{errors.age}</p>}
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 mb-2 uppercase tracking-widest italic leading-none">Chiều cao</label>
                  <input
                    type="number"
                    required
                    value={height}
                    onChange={(e) => {
                      setHeight(e.target.value);
                      if (errors.height) setErrors({ ...errors, height: '' });
                    }}
                    className={`w-full bg-neutral-50 border ${errors.height ? 'border-red-500 ring-1 ring-red-500' : 'border-neutral-200'} rounded-xl px-4 py-4 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-emerald-500 transition-all font-mono text-lg font-bold`}
                    placeholder="cm"
                  />
                  {errors.height && <p className="text-[10px] text-red-500 mt-1 font-bold italic">{errors.height}</p>}
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 mb-2 uppercase tracking-widest italic leading-none">Cân nặng</label>
                  <input
                    type="number"
                    required
                    value={weight}
                    onChange={(e) => {
                      setWeight(e.target.value);
                      if (errors.weight) setErrors({ ...errors, weight: '' });
                    }}
                    className={`w-full bg-neutral-50 border ${errors.weight ? 'border-red-500 ring-1 ring-red-500' : 'border-neutral-200'} rounded-xl px-4 py-4 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-emerald-500 transition-all font-mono text-lg font-bold`}
                    placeholder="kg"
                  />
                  {errors.weight && <p className="text-[10px] text-red-500 mt-1 font-bold italic">{errors.weight}</p>}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 rounded-xl bg-neutral-900 hover:bg-emerald-600 text-white font-black text-xl transition-all mt-8 shadow-xl shadow-black/10 active:scale-95"
              >
                TIẾP THEO
              </button>
            </form>
          </div>
        )}

        {step === 'bodyType' && (
          <div className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-xl animate-reveal">
            <h2 className="text-3xl font-bold text-neutral-900 mb-2 italic tracking-tighter uppercase">02. Thành phần cơ thể</h2>
            <p className="text-neutral-500 mb-8 font-medium">Bí mật nằm ở tỉ lệ mỡ. Hãy trung thực.</p>

            <div className="space-y-6">
              <div className="p-6 bg-neutral-50 rounded-[2rem] border border-neutral-200">
                <div className="mb-6 rounded-2xl overflow-hidden border border-neutral-200 shadow-sm relative group">
                  <img
                    src="/home/skinnyfat.webp"
                    alt="Skinny Fat Identification"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-white text-xs font-bold uppercase tracking-widest italic">Nhận diện Skinny Fat</p>
                  </div>
                </div>
                <h3 className="text-xl font-black text-neutral-900 mb-4 italic tracking-tighter uppercase">Bạn có bị "Skinny Fat" không?</h3>
                <p className="text-sm text-neutral-500 mb-6 font-medium leading-relaxed">
                  Trạng thái người gầy hoặc người có thể trạng bình thường cân đối nhưng có mỡ bụng. Khác với người mập , béo phì .
                  <a
                    href="https://www.youtube.com/watch?v=b_y9Mcb8KPU"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 text-emerald-600 font-black hover:underline inline-flex items-center gap-1 group"
                  >
                    Hướng dẫn chi tiết ?
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" x2="21" y1="14" y2="3" /></svg>
                  </a>
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setIsSkinnyFat(true)}
                    className={`py-5 rounded-2xl border-2 ${isSkinnyFat === true ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-neutral-100 bg-white text-neutral-400'} font-black italic transition-all`}
                  >
                    CÓ, LÀ TÔI
                  </button>
                  <button
                    onClick={() => setIsSkinnyFat(false)}
                    className={`py-5 rounded-2xl border-2 ${isSkinnyFat === false ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-neutral-100 bg-white text-neutral-400'} font-black italic transition-all`}
                  >
                    KHÔNG PHẢI
                  </button>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setStep('metrics')}
                  className="flex-1 py-5 rounded-2xl bg-neutral-100 text-neutral-400 font-black italic transition-all active:scale-95"
                >
                  QUAY LẠI
                </button>
                <button
                  onClick={handleNextFromBodyType}
                  disabled={isSkinnyFat === null}
                  className="flex-[2] py-5 rounded-2xl bg-neutral-900 text-white font-black text-xl italic transition-all shadow-xl shadow-black/10 disabled:opacity-50 active:scale-95"
                >
                  TIẾP TỤC
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'skinnyFatSpecs' && (
          <div className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-xl animate-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-100 italic">
              Yêu cầu chẩn đoán sâu
            </div>
            <h2 className="text-3xl font-black text-neutral-900 mb-2 italic tracking-tighter uppercase">03. CHỈ SỐ SKINNY FAT</h2>
            <p className="text-neutral-500 mb-8 font-medium">Chúng tôi cần vòng eo của bạn để tính tỉ lệ mỡ chính xác nhất cho người Skinny Fat.</p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-neutral-600 mb-2 uppercase tracking-widest italic">VÒNG EO - CHỖ LỚN NHẤT (CM)</label>
                <input
                  type="number"
                  required
                  value={waist}
                  onChange={(e) => setWaist(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-4 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono text-2xl font-black italic tracking-tighter"
                  placeholder="VD: 85"
                />
                <p className="text-xs text-neutral-400 mt-3 font-medium">Tỉ lệ vòng eo/chiều cao là chỉ số đo lường mỡ nội tạng tốt nhất hiện nay.</p>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setStep('bodyType')}
                  className="flex-1 py-5 rounded-2xl bg-neutral-100 text-neutral-400 font-black italic transition-all active:scale-95"
                >
                  QUAY LẠI
                </button>
                <button
                  onClick={handleNextToGoal}
                  disabled={!waist}
                  className="flex-[2] py-5 rounded-2xl bg-emerald-500 hover:bg-neutral-900 text-white font-black text-xl italic transition-all shadow-xl shadow-emerald-500/20 active:scale-95 duration-500"
                >
                  TIẾP TỤC
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'fitnessGoal' && (
          <div className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-xl animate-reveal">
            <h2 className="text-3xl font-black text-neutral-900 mb-2 italic tracking-tighter uppercase">04. MỤC TIÊU & CHẾ ĐỘ</h2>
            <p className="text-neutral-500 mb-8 font-medium">Bạn muốn đạt được điều gì và mức độ vận động hiện tại ra sao?</p>

            <div className="space-y-8">
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-4 uppercase tracking-widest italic">Mục tiêu chính</label>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { id: 'lose', label: 'GIẢM MỠ & GIẢM CÂN', desc: 'Thâm hụt calo, ưu tiên đốt mỡ' },
                    { id: 'maintain', label: 'TĂNG CƠ GIẢM MỠ (RECOMP)', desc: 'Xây dựng cơ bắp, giữ cân nặng' },
                    { id: 'gain', label: 'TĂNG CƠ & TĂNG CÂN', desc: 'Thặng dư calo, tối ưu sức mạnh' }
                  ].map((g) => (
                    <button
                      key={g.id}
                      onClick={() => setGoal(g.id as any)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${goal === g.id ? 'border-emerald-500 bg-emerald-50' : 'border-neutral-100'}`}
                    >
                      <p className={`font-black italic uppercase tracking-tighter ${goal === g.id ? 'text-emerald-600' : 'text-neutral-900'}`}>{g.label}</p>
                      <p className="text-xs text-neutral-400 font-medium">{g.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-4 uppercase tracking-widest italic">Tần suất vận động</label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value as any)}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl px-6 py-4 text-neutral-900 font-bold italic focus:outline-none focus:border-emerald-500 appearance-none"
                >
                  <option value="sedentary">Ít vận động (Văn phòng, ít tập)</option>
                  <option value="light">Vận động nhẹ (1-2 buổi/tuần)</option>
                  <option value="moderate">Vận động vừa (3-5 buổi/tuần)</option>
                  <option value="active">Rất năng động (6-7 buổi/tuần)</option>
                  <option value="very_active">Vận động viên / Lao động nặng</option>
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setStep(isSkinnyFat ? 'skinnyFatSpecs' : 'bodyType')}
                  className="flex-1 py-5 rounded-2xl bg-neutral-100 text-neutral-400 font-black italic transition-all active:scale-95"
                >
                  QUAY LẠI
                </button>
                <button
                  onClick={calculateResults}
                  className="flex-[2] py-5 rounded-2xl bg-neutral-900 text-white font-black text-xl italic transition-all shadow-xl shadow-black/10 active:scale-95"
                >
                  PHÂN TÍCH KẾT QUẢ
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'results' && (
          <div className="bg-white border border-neutral-200 rounded-[3rem] p-8 lg:p-12 shadow-2xl relative overflow-hidden animate-reveal max-w-2xl w-full">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>

            <div className="relative z-10 text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-600 text-xs font-black uppercase tracking-widest mb-4 border border-emerald-100">
                Phân tích hoàn tất
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-neutral-900 italic tracking-tighter uppercase leading-tight">HỒ SƠ <br /> SỨC KHỎE CỦA BẠN</h2>
            </div>

            {/* Core Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-8 bg-neutral-900 rounded-[2.5rem] text-white relative overflow-hidden group">
                <div className="absolute top-4 right-6 text-white/10 font-black text-6xl italic group-hover:scale-110 transition-transform">BMI</div>
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-1 italic">Chỉ số BMI</p>
                <p className="text-5xl font-black italic tracking-tighter mb-4">{results.bmi.toFixed(1)}</p>
                <div className="inline-flex px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest italic">
                  {results.bmiCategory}
                </div>
              </div>

              <div className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 relative group">
                <div className="absolute top-4 right-6 text-neutral-200 font-black text-6xl italic group-hover:scale-110 transition-transform">%</div>
                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em] mb-1 italic">Mức độ mỡ ước tính</p>
                <p className="text-5xl font-black text-neutral-900 mb-4 italic tracking-tighter">~{results.bodyFatEstimate}%</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase text-neutral-400">
                    <span>Cấp độ bụng:</span>
                    <span className="text-emerald-600">{results.fatLevel}</span>
                  </div>
                  <div className="w-full bg-neutral-200 rounded-full h-2 overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${results.bodyFatEstimate}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Nutrition & Macros Dashboard */}
            <div className="mb-10">
              <h3 className="text-xs font-black text-neutral-400 uppercase tracking-[0.3em] mb-6 text-center italic">Chế độ dinh dưỡng hằng ngày</h3>
              <div className="bg-white rounded-[2.5rem] border border-neutral-200 p-8 shadow-sm">
                <div className="flex flex-col items-center mb-8 pb-8 border-b border-neutral-100">
                  <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1 italic">Năng lượng cần nạp</p>
                  <p className="text-7xl font-black text-emerald-600 italic tracking-tighter">{results.targetCalories.toLocaleString()}</p>
                  <p className="text-xs font-bold text-emerald-500 mt-2 uppercase tracking-widest italic">KCAL / NGÀY</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center group">
                    <div className="h-16 w-16 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2 mx-auto group-hover:bg-emerald-500 group-hover:text-white transition-all cursor-default shadow-sm border border-emerald-100">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" /></svg>
                    </div>
                    <p className="text-3xl font-black text-emerald-600 italic tracking-tighter leading-none mb-1">{results.protein}g <br /> <span className="text-[30px] uppercase">Đạm</span></p>
                  </div>
                  <div className="text-center group">
                    <div className="h-16 w-16 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-600 mb-2 mx-auto group-hover:bg-cyan-500 group-hover:text-white transition-all cursor-default shadow-sm border border-cyan-100">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></svg>
                    </div>
                    <p className="text-3xl font-black text-cyan-600 italic tracking-tighter leading-none mb-1">{results.carbs}g <br /> <span className="text-[30px] uppercase">Bột</span></p>
                  </div>
                  <div className="text-center group">
                    <div className="h-16 w-16 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 mb-2 mx-auto group-hover:bg-orange-500 group-hover:text-white transition-all cursor-default shadow-sm border border-orange-100">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /></svg>
                    </div>
                    <p className="text-3xl font-black text-orange-600 italic tracking-tighter leading-none mb-1">{results.fats}g <br /> <span className="text-[30px] uppercase">Béo</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Roadmap Visualization */}
            <div className="mb-10 p-8 glass-card rounded-[3rem] border-2 border-emerald-100/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full"></div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-10 w-10 rounded-2xl bg-neutral-900 flex items-center justify-center text-white">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                </div>
                <h4 className="text-xl font-black text-neutral-900 italic tracking-tighter uppercase">Mục tiêu giai đoạn 1</h4>
              </div>

              <div className="grid grid-cols-2 gap-8 relative z-10">
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-neutral-400 uppercase tracking-widest italic">Cân nặng đích</p>
                  <p className="text-4xl font-black text-emerald-600 italic tracking-tighter">{results.targetWeight}kg</p>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-neutral-300"></span>
                    Hiện tại: {weight}kg
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-neutral-400 uppercase tracking-widest italic">% Mỡ đích</p>
                  <p className="text-4xl font-black text-emerald-600 italic tracking-tighter">{results.targetBodyFat}%</p>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-neutral-300"></span>
                    Hiện tại: {results.bodyFatEstimate}%
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-emerald-100 flex items-start gap-4">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                </div>
                <p className="text-xs font-medium text-neutral-500 leading-relaxed italic">
                  {results.advice}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  localStorage.setItem('fitnessResults', JSON.stringify(results));
                  navigate('/plan');
                }}
                className="group w-full py-6 rounded-3xl bg-neutral-900 hover:bg-emerald-600 text-white font-black text-xl italic transition-all duration-500 shadow-2xl shadow-black/20 flex items-center justify-center gap-3 active:scale-95"
              >
                NHẬN LỊCH TẬP NGAY
                <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </button>
              <button
                onClick={() => navigate('/nutrition')}
                className="w-full py-6 rounded-3xl bg-neutral-100 text-neutral-500 font-black text-lg italic transition-all hover:bg-neutral-200 active:scale-95 duration-300"
              >
                CHIẾN LƯỢC DINH DƯỠNG CHI TIẾT
              </button>
              <button
                onClick={() => navigate('/body-fat')}
                className="w-full py-6 rounded-3xl bg-neutral-100 text-neutral-500 font-black text-lg italic transition-all hover:bg-neutral-200 active:scale-95 duration-300"
              >
                SO SÁNH CÁC THỂ TRẠNG MỠ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
