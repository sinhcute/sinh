
import React, { useState } from 'react';
import { RewardItem } from '../types';

const SHOP_ITEMS: RewardItem[] = [
  { id: 'shop-1', name: 'VÉ CONCERT VIP - SKY TOUR', icon: 'fa-ticket-simple', type: 'TICKET', description: 'Vé hàng ghế đầu tại Sky Tour Đà Nẵng. Số lượng có hạn!', color: 'text-rose-500', price: 25000 },
  { id: 'shop-2', name: 'THẺ GARENA 200K', icon: 'fa-gamepad', type: 'ITEM', description: 'Nạp trực tiếp vào tài khoản Garena để nhận Quân Huy/Kim Cương.', color: 'text-orange-500', price: 15000 },
  { id: 'shop-3', name: 'VOUCHER WINMART 100K', icon: 'fa-cart-shopping', type: 'VOUCHER', description: 'Giảm 100K cho hóa đơn mua sắm tại WinMart Campus Đà Nẵng.', color: 'text-emerald-500', price: 8000 },
  { id: 'shop-4', name: 'T-SHIRT FPT EXCELLENCE', icon: 'fa-shirt', type: 'ITEM', description: 'Áo thun phiên bản giới hạn dành riêng cho Cóc Vàng.', color: 'text-indigo-500', price: 12000 },
  { id: 'shop-5', name: 'THẺ GỬI XE THÁNG', icon: 'fa-motorcycle', type: 'ITEM', description: 'Miễn phí gửi xe 1 tháng tại Campus Đà Nẵng.', color: 'text-zinc-400', price: 5000 },
  { id: 'shop-6', name: 'VOUCHER PHÚC LONG 50K', icon: 'fa-mug-hot', type: 'VOUCHER', description: 'Thưởng thức trà đào Phúc Long sau giờ học căng thẳng.', color: 'text-emerald-600', price: 4000 },
];

interface Props {
  gold: number;
  trainingPoints: number;
  onBuy: (item: RewardItem) => void;
  onRedeemPoints: (item: RewardItem) => void;
}

const Shop: React.FC<Props> = ({ gold, trainingPoints, onBuy, onRedeemPoints }) => {
  const [buyingId, setBuyingId] = useState<string | null>(null);

  const POINT_REWARDS: RewardItem[] = [
    { id: 'point-1', name: 'GIẤY KHEN SINH VIÊN ƯU TÚ', icon: 'fa-certificate', type: 'ITEM', description: 'Chứng nhận thành tích rèn luyện xuất sắc.', color: 'text-amber-400', price: 100 },
    { id: 'point-2', name: 'VOUCHER PHÚC LONG 50K', icon: 'fa-mug-hot', type: 'VOUCHER', description: 'Đổi 50 điểm rèn luyện lấy voucher Phúc Long.', color: 'text-emerald-600', price: 50 },
    { id: 'point-3', name: 'THẺ GỬI XE THÁNG', icon: 'fa-motorcycle', type: 'ITEM', description: 'Đổi 80 điểm rèn luyện lấy thẻ gửi xe.', color: 'text-zinc-400', price: 80 },
  ];

  const handlePurchase = (item: RewardItem) => {
    if (gold < item.price) return;
    setBuyingId(item.id);
    setTimeout(() => {
      onBuy(item);
      setBuyingId(null);
      (window as any).confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f97316', '#fbbf24']
      });
    }, 1500);
  };

  const handleRedeem = (item: RewardItem) => {
    if (trainingPoints < item.price) return;
    onRedeemPoints(item);
    (window as any).confetti({
      particleCount: 100,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#ffffff']
    });
  };

  return (
    <div className="space-y-12 pb-32">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-5xl font-black italic uppercase tracking-tighter">
            THE TOAD <span className="text-orange-500">SHOP</span>
          </h1>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Đổi nỗ lực học tập lấy phần thưởng giá trị</p>
        </div>
        <div className="flex gap-4">
          <div className="glass-card px-8 py-4 rounded-3xl flex items-center gap-4 border-orange-500/30">
            <i className="fas fa-coins text-amber-500 text-xl animate-bounce"></i>
            <div className="text-right">
              <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Ví Cóc Hiện Có</p>
              <p className="text-2xl font-black text-white italic">{gold.toLocaleString()}</p>
            </div>
          </div>
          <div className="glass-card px-8 py-4 rounded-3xl flex items-center gap-4 border-rose-500/30">
            <i className="fas fa-star text-rose-500 text-xl animate-pulse"></i>
            <div className="text-right">
              <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Điểm rèn luyện</p>
              <p className="text-2xl font-black text-white italic">{trainingPoints}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Gold Shop */}
      <section className="space-y-8">
        <h2 className="text-xs font-black uppercase text-zinc-500 tracking-[0.5em] border-l-4 border-orange-500 pl-4">Cửa hàng Gold</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SHOP_ITEMS.map(item => (
            <div key={item.id} className="glass-card p-8 rounded-[40px] relative overflow-hidden group hover:border-orange-500/40 transition-all">
              <div className={`absolute -right-10 -top-10 w-32 h-32 blur-[60px] opacity-10 group-hover:opacity-30 transition-opacity bg-current ${item.color}`}></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-center mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-white/5 border border-white/10 ${item.color}`}>
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Giá đổi</p>
                    <p className="text-xl font-black text-amber-500 italic">{item.price.toLocaleString()} G</p>
                  </div>
                </div>

                <h3 className="text-lg font-black italic uppercase text-white mb-3 group-hover:text-orange-400 transition-colors tracking-tight">
                  {item.name}
                </h3>
                <p className="text-zinc-500 text-xs font-medium leading-relaxed mb-10 flex-1">
                  {item.description}
                </p>

                <button 
                  onClick={() => handlePurchase(item)}
                  disabled={gold < item.price || buyingId === item.id}
                  className={`w-full py-5 rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 ${
                    gold >= item.price 
                    ? 'bg-gradient-to-r from-orange-600 to-rose-600 text-white shadow-xl shadow-orange-600/20 hover:scale-[1.03]' 
                    : 'bg-zinc-800 text-zinc-600 cursor-not-allowed opacity-50'
                  }`}
                >
                  {buyingId === item.id ? (
                    <i className="fas fa-spinner fa-spin text-sm"></i>
                  ) : (
                    <>
                      <i className="fas fa-cart-shopping"></i>
                      {gold >= item.price ? 'MUA NGAY' : 'KHÔNG ĐỦ GOLD'}
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Training Point Shop */}
      <section className="space-y-8">
        <h2 className="text-xs font-black uppercase text-zinc-500 tracking-[0.5em] border-l-4 border-rose-500 pl-4">Đổi điểm rèn luyện</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POINT_REWARDS.map(item => (
            <div key={item.id} className="glass-card p-8 rounded-[40px] relative overflow-hidden group hover:border-rose-500/40 transition-all">
              <div className={`absolute -right-10 -top-10 w-32 h-32 blur-[60px] opacity-10 group-hover:opacity-30 transition-opacity bg-current ${item.color}`}></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-center mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-white/5 border border-white/10 ${item.color}`}>
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Điểm cần</p>
                    <p className="text-xl font-black text-rose-500 italic">{item.price} DRL</p>
                  </div>
                </div>

                <h3 className="text-lg font-black italic uppercase text-white mb-3 group-hover:text-rose-400 transition-colors tracking-tight">
                  {item.name}
                </h3>
                <p className="text-zinc-500 text-xs font-medium leading-relaxed mb-10 flex-1">
                  {item.description}
                </p>

                <button 
                  onClick={() => handleRedeem(item)}
                  disabled={trainingPoints < item.price}
                  className={`w-full py-5 rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 ${
                    trainingPoints >= item.price 
                    ? 'bg-gradient-to-r from-rose-600 to-rose-700 text-white shadow-xl shadow-rose-600/20 hover:scale-[1.03]' 
                    : 'bg-zinc-800 text-zinc-600 cursor-not-allowed opacity-50'
                  }`}
                >
                  <i className="fas fa-gift"></i>
                  {trainingPoints >= item.price ? 'ĐỔI THƯỞNG' : 'KHÔNG ĐỦ ĐIỂM'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Shop;
