
import React from 'react';
import { UserProfile, Event, Task } from '../types';
import PetStudent from './PetStudent';

interface Props {
  profile: UserProfile;
  events: Event[];
  tasks: Task[];
  onCompleteTask: () => void;
}

const Dashboard: React.FC<Props> = ({ profile, events, tasks, onCompleteTask }) => {
  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-2">
          <h1 className="text-6xl font-black tracking-tighter italic uppercase text-white leading-tight">
            HALL OF <span className="text-orange-500">FAME</span>
          </h1>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.5em]">Hội Sinh Viên FPT • Danh hiệu: {profile.rank}</p>
        </div>
        
        <div className="glass-card p-6 rounded-[32px] min-w-[320px] bg-gradient-to-br from-orange-600/10 to-transparent scanning-light border-orange-500/20">
          <div className="flex justify-between items-end mb-3">
             <div className="space-y-1">
               <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Tiến trình Cóc Vàng</p>
               <h4 className="text-2xl font-black text-white italic tracking-tighter">LV.{profile.level}</h4>
             </div>
             <div className="text-right">
               <p className="text-[9px] font-black text-orange-400 uppercase tracking-widest">RANK UP</p>
               <p className="text-xs font-bold text-zinc-400 italic">{profile.xp} / 1000 XP</p>
             </div>
          </div>
          <div className="h-3 w-full bg-zinc-900 rounded-full overflow-hidden p-0.5 border border-white/5">
            <div className="h-full bg-gradient-to-r from-orange-600 to-amber-400 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(249,115,22,0.5)]" style={{ width: `${(profile.xp / 1000) * 100}%` }}></div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-8">
           <PetStudent profile={profile} />
           
           <section className="glass-card p-10 rounded-[48px] relative overflow-hidden border-orange-500/10">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-xl font-black uppercase tracking-widest flex items-center">
                <i className="fas fa-university mr-3 text-orange-500"></i> Dòng sự kiện FPT
              </h2>
              <button className="text-[10px] font-black uppercase text-orange-400 hover:text-white transition-colors tracking-widest">Xem tất cả</button>
            </div>
            
            <div className="space-y-8 relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-zinc-800"></div>
              <div className="flex gap-10 items-start group">
                <div className="w-6 h-6 rounded-full border-4 border-zinc-950 z-10 transition-all duration-500 bg-orange-500 group-hover:scale-125 shadow-lg group-hover:shadow-orange-500/40"></div>
                <div className="flex-1 glass-card p-6 rounded-[32px] transition-all cursor-pointer border-white/5 hover:border-orange-500/20">
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <h4 className="font-black text-white uppercase text-sm tracking-wider italic group-hover:text-orange-400 transition-colors">Khai mạc Golden Toad Season</h4>
                      <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mt-1">Hội trường A1 - 18:00 Hôm nay</p>
                    </div>
                    <span className="text-[10px] font-black text-orange-500 tracking-widest uppercase animate-pulse">Live Now</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 space-y-8">
          <section className="glass-card p-8 rounded-[40px] bg-gradient-to-br from-orange-600/10 to-transparent border-orange-500/10 flame-glow">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-orange-500 mb-8 flex items-center gap-2">
              <i className="fas fa-bolt-lightning animate-bounce"></i> NHIỆM VỤ CẤP BÁCH
            </h3>
            <div className="space-y-6">
              {tasks.slice(0, 2).map(task => (
                <div key={task.id} className="p-6 glass-card rounded-[32px] border-transparent hover:border-orange-500/30 transition-all group">
                  <p className="text-xs font-black text-white italic uppercase group-hover:text-orange-400 transition-colors mb-4">{task.title}</p>
                  <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-orange-600 to-amber-400" style={{ width: `${task.progress}%` }}></div>
                  </div>
                  <button 
                    onClick={onCompleteTask}
                    className="w-full mt-6 py-4 bg-orange-600/10 hover:bg-orange-600 text-orange-500 hover:text-white rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all shadow-lg hover:shadow-orange-600/20"
                  >
                    HOÀN THÀNH (+200 XP)
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
