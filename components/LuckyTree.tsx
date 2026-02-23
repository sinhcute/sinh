
import React from 'react';
import { LuckyTree } from '../types';

interface Props {
  tree: LuckyTree;
  onHarvest: () => void;
}

const LuckyTreeComponent: React.FC<Props> = ({ tree, onHarvest }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header className="text-center">
        <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white">Cây <span className="text-emerald-500">Thần Tài</span></h1>
        <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.5em] mt-4">Học tập để nuôi dưỡng sự sống</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="relative glass-card p-12 rounded-[60px] flex items-center justify-center min-h-[500px] overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent"></div>
          
          {/* Visual Tree Logic */}
          <div className="relative z-10 text-center space-y-8">
            <div className="relative">
              <i className={`fas fa-tree text-emerald-500 transition-all duration-1000 group-hover:scale-110`} style={{ fontSize: `${4 + tree.level}rem`, filter: `drop-shadow(0 0 ${tree.growth}px rgba(16, 185, 129, 0.4))` }}></i>
              {tree.fruits > 0 && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 flex gap-4">
                  {[...Array(tree.fruits)].map((_, i) => (
                    <i key={i} className="fas fa-apple-whole text-rose-500 animate-bounce text-2xl" style={{ animationDelay: `${i * 0.2}s` }}></i>
                  ))}
                </div>
              )}
            </div>
            
            <div className="space-y-2">
              <p className="text-3xl font-black italic text-white uppercase tracking-tighter">Level {tree.level}</p>
              <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Sức sống: {tree.growth}%</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[40px] border-emerald-500/20">
            <h3 className="font-black text-white uppercase italic tracking-wider mb-6">Trạng thái tăng trưởng</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black text-zinc-500 uppercase">
                  <span>Tiến độ ra quả</span>
                  <span>{tree.growth}%</span>
                </div>
                <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-1000" style={{ width: `${tree.growth}%` }}></div>
                </div>
              </div>
              <p className="text-xs text-zinc-400 font-medium italic">"Tập trung thêm 45 phút để thu hoạch Trái Tri Thức mới!"</p>
            </div>
          </div>

          <button 
            onClick={onHarvest}
            disabled={tree.fruits === 0}
            className={`w-full py-6 rounded-[32px] font-black text-xs uppercase tracking-[0.4em] transition-all ${
              tree.fruits > 0 
              ? 'bg-emerald-600 text-white shadow-2xl shadow-emerald-500/30 hover:scale-105 active:scale-95' 
              : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
            }`}
          >
            Hái quả tri thức ({tree.fruits})
          </button>

          <div className="glass-card p-8 rounded-[40px] bg-gradient-to-br from-indigo-600/10 to-transparent">
             <div className="flex items-center gap-4 mb-4">
               <i className="fas fa-hand-holding-heart text-indigo-400 text-xl"></i>
               <h4 className="font-black text-white uppercase text-xs tracking-widest">Cây cộng đồng</h4>
             </div>
             <p className="text-xs text-zinc-400 leading-relaxed mb-4">Bạn đã đóng góp <span className="text-white font-black">{tree.totalDonated} EXP</span> cho cây đại thụ của trường.</p>
             <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: '65%' }}></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuckyTreeComponent;
