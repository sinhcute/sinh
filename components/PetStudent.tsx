
import React from 'react';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
}

const PetStudent: React.FC<Props> = ({ profile }) => {
  const getStatusMessage = () => {
    switch(profile.petStatus) {
      case 'FIRE': return 'SIÊU BÙNG CHÁY! X10 HIỆU SUẤT';
      case 'TIRED': return 'CẦN NẠP CAFE...';
      case 'SLEEPING': return 'ĐANG MƠ VỀ GPA 4.0...';
      default: return 'ĐANG SẴN SÀNG CHINH PHỤC';
    }
  };

  const getStatusIcon = () => {
    switch(profile.petStatus) {
      case 'FIRE': return 'fa-fire-flame-curved text-orange-500 animate-bounce';
      case 'TIRED': return 'fa-battery-quarter text-rose-500';
      case 'SLEEPING': return 'fa-moon text-indigo-400';
      default: return 'fa-user-graduate text-emerald-400';
    }
  };

  return (
    <div className={`glass-card p-10 rounded-[48px] text-center relative overflow-hidden group transition-all duration-500 ${profile.petStatus === 'FIRE' ? 'flame-glow' : ''}`}>
      <div className={`absolute inset-0 bg-gradient-to-t ${profile.petStatus === 'FIRE' ? 'from-orange-600/20' : 'from-indigo-600/5'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
      
      <div className="relative z-10">
        <div className={`w-36 h-36 mx-auto rounded-[40px] flex items-center justify-center mb-8 border-4 border-zinc-900 shadow-2xl relative transition-transform group-hover:scale-110 ${profile.petStatus === 'FIRE' ? 'ring-8 ring-orange-500/20' : ''}`}>
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name}&mood=${profile.petStatus === 'TIRED' ? 'sad' : profile.petStatus === 'FIRE' ? 'surprised' : 'happy'}`} 
            className="w-full h-full rounded-[36px] bg-zinc-800"
            alt="Pet"
          />
          <div className={`absolute -bottom-4 -right-4 w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center border-2 border-white/10 shadow-xl`}>
            <i className={`fas ${getStatusIcon()} text-xl`}></i>
          </div>

          {profile.petStatus === 'FIRE' && (
            <div className="absolute -inset-4 border-4 border-orange-500/30 rounded-[44px] animate-ping pointer-events-none"></div>
          )}
        </div>

        <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white mb-2">My Nexus Soul</h3>
        <p className={`text-[10px] font-black uppercase tracking-[0.4em] mb-8 ${profile.petStatus === 'FIRE' ? 'fire-text animate-pulse' : 'text-zinc-500'}`}>
          {getStatusMessage()}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-950/50 p-4 rounded-3xl border border-white/5 group-hover:border-indigo-500/30 transition-all">
            <p className="text-[9px] font-black text-zinc-600 uppercase mb-2 tracking-widest">Trí Tuệ</p>
            <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
               <div className="h-full bg-indigo-500 shadow-[0_0_10px_#6366f1]" style={{width: '82%'}}></div>
            </div>
          </div>
          <div className="bg-zinc-950/50 p-4 rounded-3xl border border-white/5 group-hover:border-orange-500/30 transition-all">
            <p className="text-[9px] font-black text-zinc-600 uppercase mb-2 tracking-widest">Năng Lượng</p>
            <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
               <div className={`h-full ${profile.petStatus === 'FIRE' ? 'bg-orange-500 shadow-[0_0_10px_#f97316]' : 'bg-emerald-500 shadow-[0_0_10px_#10b981]'}`} style={{width: '94%'}}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetStudent;
