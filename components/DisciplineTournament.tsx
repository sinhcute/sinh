
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Participant {
  id: string;
  name: string;
  focusHours: number;
  tasksDone: number;
  rank: number;
  avatar: string;
}

interface Props {
  onJoin: () => void;
  onWin: (gold: number, certificateTitle: string) => void;
  userGold: number;
}

const DisciplineTournament: React.FC<Props> = ({ onJoin, onWin, userGold }) => {
  const [participants, setParticipants] = useState<Participant[]>([
    { id: '1', name: 'Cóc Chiến Thần', focusHours: 45, tasksDone: 12, rank: 1, avatar: 'adventurer-1' },
    { id: '2', name: 'Cóc Cần Mẫn', focusHours: 42, tasksDone: 10, rank: 2, avatar: 'adventurer-2' },
    { id: '3', name: 'Cóc Kỉ Luật', focusHours: 38, tasksDone: 15, rank: 3, avatar: 'adventurer-3' },
    { id: '4', name: 'Cóc Đà Nẵng', focusHours: 35, tasksDone: 8, rank: 4, avatar: 'QuanDN' },
  ]);

  const [isJoined, setIsJoined] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600 * 24 * 3); // 3 days in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor((seconds % (3600 * 24)) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${d}d ${h}h ${m}m ${s}s`;
  };

  const handleJoin = () => {
    setIsJoined(true);
    onJoin();
  };

  const handleClaimWin = () => {
    onWin(15000000, 'QUÁN QUÂN SIÊU KỈ LUẬT');
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-[40px] glass-card border-orange-500/30 p-12 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-transparent to-rose-600/20 opacity-50"></div>
        <div className="relative z-10 space-y-6">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block px-6 py-2 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs font-black uppercase tracking-[0.4em]"
          >
            Sự kiện đặc biệt
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-black italic uppercase text-white tracking-tighter leading-none">
            GIẢI ĐẤU <br />
            <span className="fire-text">SIÊU KỈ LUẬT</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-zinc-400 font-bold text-lg italic">
            Thách thức giới hạn bản thân, duy trì sự tập trung tuyệt đối để nhận lấy vinh quang cao nhất của Cóc Vàng.
          </p>

          <div className="flex flex-wrap justify-center gap-8 pt-6">
            <div className="glass-card px-8 py-4 rounded-3xl border-amber-500/20 shadow-lg shadow-amber-500/5">
              <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1">Thời gian còn lại</p>
              <p className="text-2xl font-mono font-black text-white">{formatTime(timeLeft)}</p>
            </div>
            <div className="glass-card px-8 py-4 rounded-3xl border-orange-500/20 shadow-lg shadow-orange-500/5">
              <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1">Tổng giải thưởng</p>
              <p className="text-2xl font-black text-orange-500">15,000,000 <span className="text-xs">GOLD</span></p>
            </div>
          </div>

          {!isJoined ? (
            <button 
              onClick={handleJoin}
              className="mt-10 px-12 py-5 bg-gradient-to-r from-orange-600 to-rose-600 rounded-2xl text-white font-black uppercase tracking-widest shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:scale-105 active:scale-95 transition-all"
            >
              THAM GIA NGAY
            </button>
          ) : (
            <div className="mt-10 flex flex-col items-center gap-4">
               <div className="px-8 py-3 rounded-full bg-green-500/20 border border-green-500/40 text-green-400 text-xs font-black uppercase tracking-widest">
                 Đã tham gia • Đang thi đấu
               </div>
               <button 
                onClick={handleClaimWin}
                className="px-8 py-3 bg-amber-500 text-black font-black uppercase text-xs rounded-xl hover:bg-amber-400 transition-colors"
               >
                 Demo: Nhận giải (Quán quân)
               </button>
            </div>
          )}
        </div>
      </div>

      {/* Leaderboard Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-black italic uppercase text-white tracking-tight flex items-center gap-3">
            <i className="fas fa-chart-line text-orange-500"></i>
            Bảng xếp hạng hiện tại
          </h2>
          
          <div className="space-y-3">
            {participants.map((p, idx) => (
              <div key={p.id} className={`glass-card p-5 rounded-3xl border-white/5 flex items-center gap-6 transition-all hover:border-orange-500/20 ${idx === 0 ? 'bg-orange-500/5 border-orange-500/20' : ''}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg ${
                  idx === 0 ? 'bg-amber-500 text-black' : 
                  idx === 1 ? 'bg-zinc-300 text-black' : 
                  idx === 2 ? 'bg-orange-700 text-white' : 'text-zinc-500'
                }`}>
                  {idx + 1}
                </div>
                
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.avatar}`} 
                  className="w-12 h-12 rounded-2xl bg-zinc-800 border border-white/10"
                  alt={p.name}
                />
                
                <div className="flex-1">
                  <p className="font-black text-white uppercase text-sm tracking-wide">{p.name}</p>
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{p.focusHours}h Tập trung • {p.tasksDone} Nhiệm vụ</p>
                </div>

                <div className="text-right">
                  <div className="w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500" style={{ width: `${(p.focusHours / 50) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-black italic uppercase text-white tracking-tight">Phần thưởng</h2>
          <div className="glass-card p-8 rounded-[40px] border-amber-500/20 space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center border border-amber-500/30">
                <i className="fas fa-certificate text-3xl text-amber-500"></i>
              </div>
              <div>
                <p className="text-white font-black uppercase text-sm">Giấy chứng nhận</p>
                <p className="text-zinc-500 text-[10px] font-bold uppercase">Hạng Legendary</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/30">
                <i className="fas fa-coins text-3xl text-orange-500"></i>
              </div>
              <div>
                <p className="text-white font-black uppercase text-sm">15,000,000 Gold</p>
                <p className="text-zinc-500 text-[10px] font-bold uppercase">Cộng trực tiếp vào ví</p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5">
              <p className="text-zinc-500 text-xs italic leading-relaxed">
                * Phần thưởng chỉ dành cho TOP 1 của giải đấu. Các thứ hạng khác sẽ nhận được phần quà an ủi tương ứng với nỗ lực.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisciplineTournament;
