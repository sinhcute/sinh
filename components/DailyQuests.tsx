
import React, { useState } from 'react';
import { Quest } from '../types';

const INITIAL_QUESTS: Quest[] = [
  { id: 'q1', title: 'Chiến Thần Dậy Sớm', description: 'Log in trước 7:00 AM để bắt đầu ngày học mới.', progress: 1, maxProgress: 1, completed: false, difficulty: 'easy', category: 'daily', reward: 200, xpReward: 100 },
  { id: 'q2', title: 'Deep Focus Master', description: 'Hoàn thành 3 phiên tập trung Pomodoro.', progress: 1, maxProgress: 3, completed: false, difficulty: 'medium', category: 'daily', reward: 500, xpReward: 300 },
  { id: 'q3', title: 'Học Nhóm Siêu Cấp', description: 'Học cùng 3 bạn khác trong sảnh Campus.', progress: 0, maxProgress: 3, completed: false, difficulty: 'hard', category: 'daily', reward: 1000, xpReward: 500 },
  { id: 'q4', title: 'Cóc Vàng Tỏa Sáng', description: 'Đạt chuỗi streak học tập 5 ngày liên tiếp.', progress: 4, maxProgress: 5, completed: false, difficulty: 'medium', category: 'daily', reward: 300, xpReward: 200 },
  { id: 'q5', title: 'Nhà Từ Thiện', description: 'Quyên góp 500 Gold vào quỹ FPT Care.', progress: 1, maxProgress: 1, completed: false, difficulty: 'easy', category: 'daily', reward: 200, xpReward: 100 },
  { id: 'q6', title: 'Cố Vấn AI', description: 'Sử dụng Mentor AI 3 lần trong ngày.', progress: 3, maxProgress: 3, completed: false, difficulty: 'medium', category: 'daily', reward: 400, xpReward: 250 },
  { id: 'q7', title: 'Vận Động Viên FPT', description: 'Tham gia hoạt động thể chất tại Campus.', progress: 1, maxProgress: 1, completed: false, difficulty: 'medium', category: 'daily', reward: 600, xpReward: 400 },
  { id: 'q8', title: 'Thủ Lĩnh Câu Lạc Bộ', description: 'Tổ chức hoặc tham gia 1 buổi họp CLB.', progress: 1, maxProgress: 1, completed: false, difficulty: 'hard', category: 'daily', reward: 1200, xpReward: 600 },
];

interface Props {
  onClaim: (quest: Quest) => void;
}

const DailyQuests: React.FC<Props> = ({ onClaim }) => {
  const [quests, setQuests] = useState(INITIAL_QUESTS);
  const [showHonorModal, setShowHonorModal] = useState<Quest | null>(null);

  const handleClaimLocal = (quest: Quest) => {
    const isHard = quest.difficulty === 'hard';
    
    (window as any).confetti({
      particleCount: isHard ? 350 : 200,
      spread: isHard ? 140 : 90,
      origin: { y: 0.6 },
      colors: isHard ? ['#fbbf24', '#f97316', '#ffffff', '#dc2626'] : ['#f97316', '#fbbf24', '#ffffff']
    });

    setQuests(prev => prev.map(q => q.id === quest.id ? { ...q, completed: true } : q));
    setShowHonorModal(quest);
    onClaim(quest);
  };

  return (
    <div className="space-y-12 pb-32">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-5xl font-black italic uppercase tracking-tighter">
            <span className="text-orange-500">DANH SÁCH</span> <span className="fire-text">THỬ THÁCH</span>
          </h1>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Dành cho sinh viên FPT vượt trội</p>
        </div>
        <div className="flex gap-4">
           <div className="glass-card px-6 py-3 rounded-2xl flex items-center gap-3 border-orange-500/20 shadow-xl">
             <i className="fas fa-frog text-orange-500"></i>
             <span className="text-[10px] font-black uppercase text-white tracking-widest">
               Tiến độ Cóc: {quests.filter(q => q.completed).length}/{quests.length}
             </span>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {quests.map(quest => (
          <div key={quest.id} className={`glass-card p-8 rounded-[40px] relative overflow-hidden group transition-all duration-500 ${quest.completed ? 'opacity-40 grayscale' : 'hover:border-orange-500/50 hover:scale-[1.02]'}`}>
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-10 transition-all group-hover:opacity-30 ${quest.difficulty === 'hard' ? 'bg-orange-600' : quest.difficulty === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <span className={`text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                  quest.difficulty === 'hard' ? 'bg-rose-500/20 text-rose-500' : 
                  quest.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-500' : 'bg-emerald-500/20 text-emerald-400'
                }`}>
                  {quest.difficulty}
                </span>
                <div className="flex gap-2">
                   <div className="text-amber-500 font-black text-[10px] flex items-center gap-1">
                     <i className="fas fa-coins"></i> {quest.reward}
                   </div>
                   <div className="text-orange-400 font-black text-[10px] flex items-center gap-1">
                     <i className="fas fa-bolt"></i> {quest.xpReward}
                   </div>
                </div>
              </div>

              <h3 className="text-xl font-black italic uppercase text-white mb-3 tracking-tighter group-hover:text-orange-400 transition-colors">
                {quest.title}
              </h3>
              <p className="text-zinc-500 text-[11px] font-medium leading-relaxed mb-8">
                {quest.description}
              </p>

              <div className="mt-auto space-y-4">
                <div className="flex justify-between items-center text-[9px] font-black text-zinc-600 uppercase tracking-widest">
                  <span>Tiến độ: {quest.progress}/{quest.maxProgress}</span>
                  <span>{Math.round((quest.progress / quest.maxProgress) * 100)}%</span>
                </div>
                <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden p-0.5 border border-white/5">
                   <div 
                    className={`h-full rounded-full transition-all duration-1000 ${quest.progress >= quest.maxProgress ? 'bg-orange-500 shadow-[0_0_10px_#f97316]' : 'bg-zinc-800 shadow-[0_0_10px_#27272a]'}`} 
                    style={{ width: `${Math.min(100, (quest.progress / quest.maxProgress) * 100)}%` }}
                   ></div>
                </div>
                
                <button 
                  disabled={quest.progress < quest.maxProgress || quest.completed}
                  onClick={() => handleClaimLocal(quest)}
                  className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${
                    quest.completed 
                    ? 'bg-zinc-800 text-zinc-600' 
                    : quest.progress >= quest.maxProgress 
                      ? 'bg-gradient-to-r from-orange-600 to-rose-600 text-white hover:scale-105 shadow-xl shadow-orange-600/30' 
                      : 'bg-white/5 text-zinc-700 cursor-not-allowed'
                  }`}
                >
                  {quest.completed ? 'ĐÃ NHẬN THƯỞNG' : quest.progress >= quest.maxProgress ? 'NHẬN THƯỞNG NGAY!' : 'ĐANG THỰC HIỆN'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showHonorModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="relative max-w-2xl w-full animate-in zoom-in-95 slide-in-from-bottom-20 duration-500">
            <div className="absolute -inset-10 bg-orange-600/20 blur-[120px] rounded-full animate-pulse"></div>
            
            <div className={`glass-card cert-hologram p-12 rounded-[56px] text-center border-orange-500/50 relative overflow-hidden victory-pulse ${showHonorModal.difficulty === 'hard' ? 'ring-4 ring-amber-500/30 shadow-[0_0_80px_rgba(251,191,36,0.2)]' : ''}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-transparent to-rose-600/10 pointer-events-none"></div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className={`w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-700 rounded-3xl flex items-center justify-center text-white text-4xl shadow-2xl mb-8 border-2 border-white/20 animate-bounce ${showHonorModal.difficulty === 'hard' ? 'golden-toad-glow' : ''}`}>
                  <i className={`fas ${showHonorModal.difficulty === 'hard' ? 'fa-frog' : 'fa-award'}`}></i>
                </div>
                
                <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-orange-500 mb-6">ĐẠI HỌC FPT - CAMPUS ĐÀ NẴNG</h2>
                
                <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white mb-4">
                  GIẤY CHỨNG NHẬN
                </h1>
                
                <h2 className="text-2xl md:text-3xl font-black italic text-orange-400 uppercase mb-8 fire-text">
                  {showHonorModal.difficulty === 'hard' ? 'CHIẾN THẦN CÓC VÀNG' : 'SINH VIÊN XUẤT SẮC'}
                </h2>
                
                <div className="w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mb-8"></div>
                
                <p className="text-zinc-300 text-sm font-medium leading-relaxed max-w-md mb-8">
                  Hội Sinh Viên FPT Vượt Trội vinh dự trao tặng danh hiệu này vì những nỗ lực không ngừng nghỉ trong thử thách:
                  <br />
                  <span className="text-white font-black italic uppercase mt-2 block tracking-widest text-glow-gold">
                    "{showHonorModal.title}"
                  </span>
                </p>
                
                <div className="flex gap-10 mb-12">
                  <div className="text-center">
                    <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Mã Số Cóc</p>
                    <p className="text-xl font-black text-white italic">FPT-DN-2025</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Ngày Cấp</p>
                    <p className="text-xl font-black text-white italic">{new Date().toLocaleDateString('vi-VN')}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => setShowHonorModal(null)}
                  className="px-12 py-5 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-xl shadow-orange-600/20 hover:scale-105 transition-all"
                >
                  TỰ HÀO QUÁ FPT ƠI!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyQuests;
