
import React from 'react';
import { AppView, UserProfile } from '../types';

interface Props {
  current: AppView;
  onNavigate: (view: AppView) => void;
  profile: UserProfile;
}

const Sidebar: React.FC<Props> = ({ current, onNavigate, profile }) => {
  const menus = [
    { id: AppView.DASHBOARD, label: 'Đại sảnh Cóc', icon: 'fa-fort-awesome' },
    { id: AppView.SHOP, label: 'Cửa hàng Cóc', icon: 'fa-shop' },
    { id: AppView.QUESTS, label: 'Nhiệm vụ Cóc', icon: 'fa-fire-flame-curved' },
    { id: AppView.MINI_GAME, label: 'Game Cóc Vàng', icon: 'fa-gamepad' },
    { id: AppView.GACHA, label: 'Gacha Nhân phẩm', icon: 'fa-dice-d20' },
    { id: AppView.FOCUS, label: 'Luyện Cóc (Focus)', icon: 'fa-brain' },
    { id: AppView.LUCKY_TREE, label: 'Vườn Cóc Vàng', icon: 'fa-seedling' },
    { id: AppView.TIMELINE, label: 'Dòng thời gian', icon: 'fa-timeline' },
    { id: AppView.TOURNAMENT, label: 'Siêu Kỉ Luật', icon: 'fa-trophy' },
    { id: AppView.TEAMS, label: 'Tổ đội cùng tiến', icon: 'fa-users' },
    { id: AppView.EXCITING_EVENTS, label: 'Sự kiện hấp dẫn', icon: 'fa-calendar-star' },
    { id: AppView.LEADERBOARD, label: 'Bảng Vàng', icon: 'fa-crown' },
  ];

  return (
    <aside className="w-full lg:w-72 glass-card lg:h-screen flex flex-col border-r border-orange-500/10 z-40">
      <div className="p-8">
        <div className="flex flex-col gap-1 mb-10 group cursor-pointer" onClick={() => onNavigate(AppView.DASHBOARD)}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.4)] group-hover:rotate-12 transition-transform">
              <i className="fas fa-frog text-white text-xl"></i>
            </div>
            <span className="text-xl font-extrabold tracking-tighter uppercase italic text-white">FPT <span className="text-orange-500">EXCELLENCE</span></span>
          </div>
          <span className="text-[8px] font-black uppercase text-zinc-500 tracking-[0.3em] mt-1 pl-1">Hội Sinh Viên Vượt Trội</span>
        </div>

        <div className="space-y-1 overflow-y-auto max-h-[60vh] custom-scrollbar">
          {menus.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all text-sm font-bold uppercase tracking-widest ${
                current === item.id 
                ? 'bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg shadow-orange-500/20' 
                : 'text-zinc-500 hover:text-orange-400 hover:bg-orange-500/5'
              }`}
            >
              <i className={`fas ${item.icon} w-5 text-center`}></i>
              <span className="text-[9px]">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto p-8 border-t border-white/5 space-y-4">
        <div className="flex items-center gap-4 cursor-pointer hover:bg-white/5 p-2 rounded-2xl transition-all" onClick={() => onNavigate(AppView.AVATAR_STUDIO)}>
          <div className="relative">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.avatarSeed}&mood=${profile.avatarOptions?.mood || 'happy'}`} 
              className="w-12 h-12 rounded-2xl bg-zinc-800 border border-orange-500/20 shadow-lg" 
              alt="Avatar" 
            />
            <div className={`absolute -top-2 -right-2 bg-orange-600 text-[9px] font-black px-1.5 py-0.5 rounded-md border-2 border-zinc-900 shadow-lg`}>
              LV.{profile.level}
            </div>
          </div>
          <div className="overflow-hidden">
            <p className="font-bold text-white truncate uppercase text-[9px] tracking-wider mb-1">{profile.name}</p>
            <p className="text-[8px] font-black text-orange-400 uppercase tracking-widest">{profile.rank}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
