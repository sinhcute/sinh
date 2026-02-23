
import React from 'react';
import { LeaderboardEntry } from '../types';

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  // Added contribution property to satisfy LeaderboardEntry interface
  { id: '1', name: 'Trần Minh', level: 42, xp: 850, rank: 'Vàng Master', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Minh', contribution: 5000 },
  { id: '2', name: 'Nguyễn Hoa', level: 38, xp: 420, rank: 'Vàng Master', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hoa', contribution: 4500 },
  { id: '3', name: 'Lê Tuấn', level: 31, xp: 900, rank: 'Vàng Master', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tuan', contribution: 3200 },
  { id: '4', name: 'Phạm Linh', level: 25, xp: 120, rank: 'Bạc Scholar', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Linh', contribution: 2100 },
  { id: '5', name: 'Đặng Quân', level: 24, xp: 850, rank: 'Bạc Scholar', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Quan', contribution: 1800 },
];

const Leaderboard: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter">Bảng <span className="text-indigo-500">Vinh Quang</span></h1>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Đường đua tri thức • Reset sau 7 ngày</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 glass-card rounded-2xl text-[10px] font-black uppercase tracking-widest text-indigo-400">Tuần này</button>
          <button className="px-6 py-3 glass-card rounded-2xl text-[10px] font-black uppercase tracking-widest text-zinc-500">Mọi thời đại</button>
        </div>
      </header>

      <div className="space-y-4">
        {MOCK_LEADERBOARD.map((entry, index) => (
          <div key={entry.id} className={`flex items-center gap-6 p-6 glass-card rounded-[32px] transition-all hover:scale-[1.01] ${index === 4 ? 'border-indigo-500/50 bg-indigo-500/5' : ''}`}>
            <div className={`w-10 h-10 flex items-center justify-center font-black italic text-xl ${index === 0 ? 'text-amber-400' : index === 1 ? 'text-zinc-400' : index === 2 ? 'text-amber-700' : 'text-zinc-600'}`}>
              #{index + 1}
            </div>
            <img src={entry.avatar} className="w-14 h-14 rounded-2xl bg-zinc-800" alt={entry.name} />
            <div className="flex-1">
              <h3 className="font-bold text-white uppercase tracking-wider flex items-center gap-2">
                {entry.name}
                {index === 4 && <span className="text-[8px] bg-indigo-600 text-white px-2 py-0.5 rounded-full uppercase font-black">Bạn</span>}
              </h3>
              <p className="text-[10px] font-bold text-zinc-500 uppercase">{entry.rank}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-black text-indigo-400">LV.{entry.level}</p>
              <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{entry.xp} EXP</p>
            </div>
            {index < 3 && (
              <div className="w-10 h-10 flex items-center justify-center text-amber-500/20 text-3xl">
                <i className="fas fa-crown"></i>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-10 glass-card rounded-[40px] bg-gradient-to-r from-indigo-600/10 to-transparent border-dashed border-2 border-indigo-500/20 text-center">
        <i className="fas fa-circle-info text-indigo-500 mb-4 text-2xl"></i>
        <h4 className="text-lg font-bold uppercase italic text-white">Cơ chế thăng hạng</h4>
        <p className="text-zinc-500 text-sm max-w-lg mx-auto mt-2 font-medium">Top 3 tuần này sẽ nhận được rương <span className="text-amber-500 font-bold">LEGENDARY GACHA</span> miễn phí và danh hiệu độc quyền!</p>
      </div>
    </div>
  );
};

export default Leaderboard;