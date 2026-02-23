
import React, { useState, useEffect } from 'react';

interface Props {
  onFinish: () => void;
}

const FocusMode: React.FC<Props> = ({ onFinish }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      onFinish();
      setTimeLeft(25 * 60);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onFinish]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center space-y-12">
      <div className="text-center">
        <h2 className="text-xs font-black uppercase tracking-[0.5em] text-zinc-500 mb-4">Deep Focus Engine</h2>
        <p className="text-zinc-600 font-bold italic">Loại bỏ mọi xao nhãng. Chỉ có bạn và mục tiêu.</p>
      </div>

      <div className={`relative w-80 h-80 flex items-center justify-center rounded-full border-8 border-white/5 shadow-2xl transition-all duration-1000 ${isActive ? 'scale-110 shadow-indigo-500/20 border-indigo-500/20' : ''}`}>
        <div className="text-7xl font-black text-white italic tracking-tighter">
          {formatTime(timeLeft)}
        </div>
        {/* Breathing Ring */}
        {isActive && (
          <div className="absolute inset-0 rounded-full border-2 border-indigo-500/40 animate-ping opacity-20"></div>
        )}
      </div>

      <div className="flex gap-6">
        <button 
          onClick={() => setIsActive(!isActive)}
          className={`px-12 py-5 rounded-[32px] font-black text-xs uppercase tracking-[0.3em] transition-all shadow-xl ${
            isActive ? 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700' : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-500/30'
          }`}
        >
          {isActive ? 'TẠM DỪNG' : 'BẮT ĐẦU TẬP TRUNG'}
        </button>
        <button 
          onClick={() => { setIsActive(false); setTimeLeft(25 * 60); }}
          className="px-8 py-5 glass-card rounded-[32px] font-black text-xs uppercase tracking-[0.3em] text-zinc-500 hover:text-rose-500 transition-all"
        >
          RESET
        </button>
      </div>

      <div className="grid grid-cols-3 gap-10 opacity-40">
        <i className="fas fa-volume-low text-xl"></i>
        <i className="fas fa-wind text-xl"></i>
        <i className="fas fa-mug-hot text-xl"></i>
      </div>
    </div>
  );
};

export default FocusMode;
