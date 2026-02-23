
import React from 'react';
import { Quest } from '../types';

interface QuestCardProps {
  quest: Quest;
  onClaim: (id: string) => void;
}

const QuestCard: React.FC<QuestCardProps> = ({ quest, onClaim }) => {
  const progressPercent = (quest.progress / quest.maxProgress) * 100;
  
  const difficultyColor = {
    easy: 'text-emerald-400 bg-emerald-400/10',
    medium: 'text-amber-400 bg-amber-400/10',
    hard: 'text-rose-400 bg-rose-400/10'
  };

  return (
    <div className={`group relative p-6 glass rounded-[32px] overflow-hidden transition-all duration-300 hover:translate-y-[-4px] ${quest.completed ? 'opacity-60 grayscale-[0.5]' : 'hover:border-indigo-500/50'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2">
          <span className={`text-[10px] font-extrabold uppercase px-3 py-1 rounded-lg ${difficultyColor[quest.difficulty]}`}>
            {quest.difficulty}
          </span>
          <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-lg bg-white/5 text-zinc-400">
            {quest.category === 'daily' ? 'Hàng ngày' : quest.category === 'weekly' ? 'Hàng tuần' : 'Thành tựu'}
          </span>
        </div>
        <div className="bg-amber-400/10 text-amber-400 px-3 py-1 rounded-full text-xs font-black flex items-center">
          <i className="fas fa-coins mr-1.5"></i> {quest.reward}
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{quest.title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-2">{quest.description}</p>
      
      <div className="space-y-3">
        <div className="flex justify-between text-[11px] font-black text-zinc-500 uppercase tracking-widest">
          <span>Tiến độ</span>
          <span className={quest.progress >= quest.maxProgress ? 'text-indigo-400' : ''}>{quest.progress} / {quest.maxProgress}</span>
        </div>
        <div className="h-2 w-full bg-zinc-800/50 rounded-full overflow-hidden p-[2px]">
          <div 
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              quest.completed ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-violet-500 neon-glow'
            }`}
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      <button
        disabled={quest.progress < quest.maxProgress || quest.completed}
        onClick={() => onClaim(quest.id)}
        className={`w-full mt-6 py-3 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all ${
          quest.completed 
            ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
            : quest.progress >= quest.maxProgress
              ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/30 active:scale-95'
              : 'bg-white/5 text-zinc-600 cursor-not-allowed'
        }`}
      >
        {quest.completed ? 'Đã hoàn thành' : quest.progress >= quest.maxProgress ? 'Nhận thưởng ngay' : 'Đang thực hiện'}
      </button>

      {/* Trang trí hiệu ứng ánh sáng */}
      <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-indigo-600/5 blur-[40px] rounded-full pointer-events-none"></div>
    </div>
  );
};

export default QuestCard;
