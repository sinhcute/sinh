
import React from 'react';
import { FundStats } from '../types';

interface Props {
  stats: FundStats;
  onDonate: (amount: number) => void;
  userGold: number;
}

const StudentFund: React.FC<Props> = ({ stats, onDonate, userGold }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="text-center space-y-4">
        <div className="w-20 h-20 bg-rose-500/10 text-rose-500 rounded-[32px] flex items-center justify-center text-3xl mx-auto shadow-2xl animate-pulse">
           <i className="fas fa-hand-holding-heart"></i>
        </div>
        <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white">Quỹ <span className="text-rose-500">Nexus Care</span></h1>
        <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.5em]">Gieo hy vọng • Gặt tương lai</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-8 rounded-[40px] text-center border-rose-500/20">
           <p className="text-[10px] font-black text-zinc-500 uppercase mb-2 tracking-widest">Tổng quỹ đã gây</p>
           <p className="text-3xl font-black text-white italic">{stats.totalGoldRaised.toLocaleString()} <span className="text-amber-500">Gold</span></p>
        </div>
        <div className="glass-card p-8 rounded-[40px] text-center border-emerald-500/20">
           <p className="text-[10px] font-black text-zinc-500 uppercase mb-2 tracking-widest">Sinh viên được giúp</p>
           <p className="text-3xl font-black text-white italic">{stats.studentsHelped}</p>
        </div>
        <div className="glass-card p-8 rounded-[40px] text-center border-indigo-500/20">
           <p className="text-[10px] font-black text-zinc-500 uppercase mb-2 tracking-widest">Mục tiêu quý này</p>
           <p className="text-3xl font-black text-white italic">{(stats.targetGoal / 1000).toFixed(0)}K</p>
        </div>
      </div>

      <div className="glass-card p-12 rounded-[56px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 blur-[100px] -z-10"></div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-6 flex-1">
            <h3 className="text-2xl font-black italic uppercase text-white tracking-tighter">Đóng góp của bạn</h3>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-md italic font-medium">
              "Mỗi Gold bạn quyên góp sẽ được Nexus quy đổi thành hỗ trợ phí sinh hoạt và giáo trình cho các bạn sinh viên vượt khó tại trường."
            </p>
            <div className="flex items-center gap-2 text-amber-500 font-black text-xs uppercase tracking-widest">
              <i className="fas fa-coins"></i> Ví hiện tại: {userGold} Gold
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center md:justify-end">
             {[500, 1000, 2000].map(amount => (
               <button 
                key={amount}
                onClick={() => onDonate(amount)}
                disabled={userGold < amount}
                className={`px-8 py-5 rounded-[28px] font-black text-xs uppercase tracking-widest transition-all ${
                  userGold >= amount 
                  ? 'glass-card hover:bg-rose-600 hover:text-white border-rose-500/20' 
                  : 'bg-zinc-800 text-zinc-700 cursor-not-allowed opacity-30'
                }`}
               >
                 Quyên góp {amount}
               </button>
             ))}
          </div>
        </div>
      </div>

      <div className="p-8 glass-card rounded-[40px] border-dashed border-2 border-white/5 text-center">
        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] mb-4">Minh bạch dòng tiền</p>
        <div className="flex justify-center gap-10 opacity-40 grayscale hover:grayscale-0 transition-all">
          <i className="fas fa-university text-3xl"></i>
          <i className="fas fa-shield-halved text-3xl"></i>
          <i className="fas fa-file-signature text-3xl"></i>
        </div>
      </div>
    </div>
  );
};

export default StudentFund;
