
import React, { useState } from 'react';
import { GachaItem } from '../types';

const ITEMS: GachaItem[] = [
  { id: 'myth-1', name: '5000 KIM CƯƠNG FF', rarity: 'mythical', icon: 'fa-gem', description: 'Nạp trực tiếp vào ID game của bạn!', color: 'text-cyan-400', rewardType: 'DIAMONDS', value: 5000 },
  { id: 'myth-2', name: 'VÉ CONCERT VIP', rarity: 'mythical', icon: 'fa-ticket-simple', description: 'Vé hàng ghế đầu và quyền lợi gặp gỡ nghệ sĩ.', color: 'text-rose-500', rewardType: 'TICKET' },
  { id: 'legend-1', name: 'WINMART VOUCHER 50%', rarity: 'legendary', icon: 'fa-cart-shopping', description: 'Giảm 50% tổng hóa đơn tại WinMart.', color: 'text-amber-500', rewardType: 'VOUCHER' },
  { id: 'legend-2', name: 'THẺ ƯU TIÊN EVENT', rarity: 'legendary', icon: 'fa-star', description: 'Quyền lợi check-in nhanh tại mọi sự kiện trường.', color: 'text-indigo-400', rewardType: 'TICKET' },
  { id: 'rare-1', name: '1000 GOLD SIÊU CẤP', rarity: 'rare', icon: 'fa-coins', description: 'Nạp ngay vào ví Nexus của bạn.', color: 'text-emerald-400', rewardType: 'GOLD', value: 1000 },
  { id: 'common-1', name: 'Bùa Trì Hoãn 1h', rarity: 'common', icon: 'fa-clock', description: 'Tạm dừng deadline trong 60 phút.', color: 'text-zinc-400', rewardType: 'GOLD' },
];

interface GachaProps {
  gold: number;
  onPull: (item: GachaItem, cost: number) => void;
}

const GachaGame: React.FC<GachaProps> = ({ gold, onPull }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<GachaItem | null>(null);
  const [shake, setShake] = useState(false);

  const pull = () => {
    if (gold < 1000 || isSpinning) return;
    setIsSpinning(true);
    setResult(null);
    setShake(true);

    setTimeout(() => {
      const rand = Math.random() * 100;
      let item: GachaItem;
      
      if (rand < 2) item = ITEMS[Math.floor(Math.random() * 2)]; // 2% Mythical
      else if (rand < 10) item = ITEMS[2 + Math.floor(Math.random() * 2)]; // 8% Legendary
      else if (rand < 30) item = ITEMS[4]; // 20% Rare
      else item = ITEMS[5]; // 70% Common
      
      setResult(item);
      onPull(item, 1000);
      setIsSpinning(false);
      setShake(false);

      if (item.rarity === 'mythical' || item.rarity === 'legendary') {
        (window as any).confetti({
          particleCount: 200,
          spread: 120,
          origin: { y: 0.5 },
          colors: ['#00f2ff', '#ff00ea', '#fbbf24']
        });
      }
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-32">
      <div className={`glass-card p-12 rounded-[56px] text-center relative overflow-hidden transition-all duration-300 ${shake ? 'shake-heavy' : ''}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-transparent to-rose-600/10 pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-rose-600 to-orange-500 text-white rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-6 shadow-[0_0_20px_rgba(225,29,72,0.5)] animate-pulse">
            SỰ KIỆN GIỚI HẠN: SINH VIÊN ƯU TÚ
          </div>
          <h2 className="text-5xl font-black italic tracking-tighter mb-4 uppercase">
            QUAY <span className="text-indigo-500">NHÂN PHẨM</span> <span className="fire-text">EXPLOSION</span>
          </h2>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mb-10 italic">Cơ hội nhận 5000 Kim Cương FF & Vé Concert VIP</p>
          
          <div className="flex justify-center mb-12">
            <div className={`w-80 h-80 rounded-full flex items-center justify-center relative ${isSpinning ? 'animate-spin-slow' : ''}`}>
              <div className={`absolute inset-0 rounded-full border-8 border-dashed ${isSpinning ? 'border-orange-500 animate-spin' : 'border-zinc-800'}`}></div>
              <div className={`w-64 h-64 rounded-full glass-card flex items-center justify-center shadow-2xl transition-all duration-500 ${result?.rarity === 'mythical' ? 'card-mythical scale-110' : ''}`}>
                {isSpinning ? (
                  <div className="text-center">
                    <i className="fas fa-burst text-6xl text-orange-500 animate-ping"></i>
                  </div>
                ) : result ? (
                  <div className="text-center animate-bounce">
                    <i className={`fas ${result.icon} text-7xl mb-4 ${result.color} filter drop-shadow(0 0 15px currentColor)`}></i>
                    <p className={`font-black uppercase text-sm tracking-widest ${result.color}`}>{result.name}</p>
                  </div>
                ) : (
                  <div className="text-center group">
                    <i className="fas fa-gift text-7xl text-zinc-700 group-hover:text-rose-500 transition-colors"></i>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button 
            onClick={pull}
            disabled={gold < 1000 || isSpinning}
            className={`px-16 py-6 rounded-full font-black text-sm uppercase tracking-[0.4em] transition-all relative overflow-hidden ${gold >= 1000 ? 'bg-gradient-to-r from-orange-600 to-rose-600 text-white hover:scale-105 shadow-[0_0_30px_rgba(249,115,22,0.5)] flame-glow' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}`}
          >
            {isSpinning ? 'ĐANG KẾT NỐI VŨ TRỤ...' : 'TRIỆU HỒI NGAY (+1000 GOLD)'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.slice(0, 4).map(item => (
          <div key={item.id} className={`glass-card p-6 rounded-[32px] border-t-2 scanning-light transition-transform hover:translate-y-[-4px] ${item.rarity === 'mythical' ? 'border-rose-500 shadow-rose-500/20 shadow-lg' : 'border-indigo-500/30'}`}>
            <div className="flex items-center gap-3 mb-4">
               <i className={`fas ${item.icon} ${item.color}`}></i>
               <span className={`text-[10px] font-black uppercase tracking-widest ${item.color}`}>{item.rarity}</span>
            </div>
            <h4 className="font-black text-xs text-white uppercase mb-2">{item.name}</h4>
            <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GachaGame;
