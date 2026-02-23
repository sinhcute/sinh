
import React from 'react';
import { LeaderboardEntry } from '../types';

const TOP_STUDENTS: LeaderboardEntry[] = [
  // Added contribution property to satisfy LeaderboardEntry interface
  { id: '1', name: 'Sơn Tùng M-TP', level: 99, xp: 9999, rank: 'Thần Thánh', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tung', isTopProductivity: true, contribution: 100000 },
  { id: '2', name: 'Jungkook (BTS)', level: 88, xp: 8888, rank: 'Huyền Thoại', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JK', isTopProductivity: true, contribution: 95000 },
  { id: '3', name: 'Anh Quân', level: 25, xp: 850, rank: 'Bạc Scholar', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Quan', contribution: 15000 }
];

const CampusHonor: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white">Đại Sảnh <span className="text-amber-500">Danh Vọng</span></h2>
        <p className="text-zinc-500 font-bold uppercase text-xs tracking-[0.5em]">Vinh danh những chiến thần học tập của trường</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TOP_STUDENTS.map((student, idx) => (
          <div key={student.id} className={`glass-card p-10 rounded-[40px] text-center relative ${idx === 0 ? 'border-amber-500/30 ring-4 ring-amber-500/10' : ''}`}>
            {idx === 0 && <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 honor-badge rounded-full flex items-center justify-center text-zinc-950 text-xl font-black shadow-xl"><i className="fas fa-crown"></i></div>}
            
            <div className="relative w-32 h-32 mx-auto mb-6">
               <img src={student.avatar} className="w-full h-full rounded-[40px] bg-zinc-800 border-4 border-zinc-900 shadow-2xl" alt="avatar" />
               <div className="absolute -bottom-2 -right-2 bg-indigo-600 px-3 py-1 rounded-xl text-[10px] font-black border-2 border-zinc-950">RANK {idx+1}</div>
            </div>

            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-2">{student.name}</h3>
            <p className="text-amber-500 font-black uppercase text-[10px] tracking-widest mb-6">{student.rank}</p>
            
            <div className="flex justify-center gap-4 border-t border-white/5 pt-6">
              <div>
                <p className="text-[8px] font-black text-zinc-500 uppercase">Level</p>
                <p className="text-xl font-black text-white italic">{student.level}</p>
              </div>
              <div className="w-[1px] bg-white/5"></div>
              <div>
                <p className="text-[8px] font-black text-zinc-500 uppercase">XP</p>
                <p className="text-xl font-black text-white italic">{student.xp}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 rounded-[40px] border-indigo-500/20 bg-indigo-500/5 text-center">
        <p className="text-sm font-bold text-zinc-400 italic">"Lọt top vinh danh để nhận được đặc quyền <span className="text-indigo-400 font-black uppercase">Nexus VIP Pass</span> miễn phí tháng tới!"</p>
      </div>
    </div>
  );
};

export default CampusHonor;