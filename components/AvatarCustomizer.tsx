
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  onUpdate: (updates: Partial<UserProfile>) => void;
}

const AvatarCustomizer: React.FC<Props> = ({ profile, onUpdate }) => {
  const [seed, setSeed] = useState(profile.avatarSeed);
  const [mood, setMood] = useState(profile.avatarOptions?.mood || 'happy');
  
  const moods = ['happy', 'surprised', 'serious', 'cool'];
  const presets = ['Quan', 'FPT-er', 'Student-01', 'Cóc Vàng', 'Dev-FPT'];

  const handleSave = () => {
    onUpdate({ 
      avatarSeed: seed,
      avatarOptions: { ...profile.avatarOptions, mood, top: '', accessories: '' }
    });
    (window as any).confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f97316', '#fbbf24']
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-32">
      <header>
        <h1 className="text-4xl font-black italic uppercase tracking-tighter">Avatar <span className="text-orange-500">Studio</span></h1>
        <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Định hình phong cách Cóc FPT của bạn</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="glass-card p-12 rounded-[56px] flex flex-col items-center gap-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 to-transparent pointer-events-none"></div>
          <div className="w-64 h-64 rounded-[48px] bg-zinc-800 border-4 border-orange-500/20 shadow-2xl relative overflow-hidden transition-transform group-hover:scale-105">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&mood=${mood}`} 
              className="w-full h-full"
              alt="Preview" 
            />
          </div>
          <button 
            onClick={() => setSeed(Math.random().toString(36).substring(7))}
            className="px-8 py-3 bg-white/5 hover:bg-orange-500/10 text-orange-500 rounded-full font-black text-[10px] uppercase tracking-widest border border-orange-500/20 transition-all"
          >
            <i className="fas fa-shuffle mr-2"></i> Ngẫu nhiên
          </button>
        </div>

        <div className="space-y-8">
          <section className="space-y-4">
            <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Biểu cảm (Mood)</h4>
            <div className="flex flex-wrap gap-3">
              {moods.map(m => (
                <button
                  key={m}
                  onClick={() => setMood(m)}
                  className={`px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                    mood === m ? 'bg-orange-600 text-white shadow-lg' : 'bg-zinc-800 text-zinc-500 hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Gợi ý phong cách</h4>
            <div className="flex flex-wrap gap-3">
              {presets.map(p => (
                <button
                  key={p}
                  onClick={() => setSeed(p)}
                  className={`px-4 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest border transition-all ${
                    seed === p ? 'border-orange-500 bg-orange-500/10 text-orange-500' : 'border-white/5 bg-zinc-800 text-zinc-500'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </section>

          <button 
            onClick={handleSave}
            className="w-full py-6 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-[32px] font-black text-xs uppercase tracking-[0.4em] shadow-xl shadow-orange-600/20 hover:scale-[1.02] transition-all"
          >
            LƯU THAY ĐỔI
          </button>
        </div>
      </div>
    </div>
  );
};

export default AvatarCustomizer;
