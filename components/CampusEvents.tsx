
import React from 'react';
import { Event } from '../types';

const CampusEvents: React.FC = () => {
  const events: Event[] = [
    { 
      id: 'bts-1', 
      title: 'COLLAB: BTS ĐẾN TRƯỜNG', 
      type: 'COLLAB', 
      start: new Date(), 
      end: new Date(), 
      description: 'Hoàn thành 10 giờ học nhóm để unlock ca khúc Permission to Dance độc quyền tại sảnh Nexus.' 
    },
    { 
      id: 'music-1', 
      title: 'ĐÊM NHẠC CHILL & STUDY', 
      type: 'MUSIC', 
      start: new Date(), 
      end: new Date(), 
      description: 'Phòng trà Lofi với sự góp mặt của các nghệ sĩ Indie hàng đầu.' 
    }
  ];

  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter">Sự kiện <span className="text-rose-500">Học xá</span></h1>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Đừng bỏ lỡ những khoảnh khắc bùng nổ</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {events.map(event => (
          <div key={event.id} className={`glass-card p-10 rounded-[48px] overflow-hidden relative group cursor-pointer ${event.type === 'COLLAB' ? 'border-violet-500/30' : 'border-emerald-500/30'}`}>
            <div className={`absolute -right-20 -top-20 w-64 h-64 blur-[80px] opacity-20 transition-all group-hover:opacity-40 ${event.type === 'COLLAB' ? 'bg-violet-600' : 'bg-emerald-600'}`}></div>
            
            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-center">
                <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${event.type === 'COLLAB' ? 'bg-violet-600 text-white' : 'bg-emerald-600 text-white'}`}>
                  {event.type}
                </span>
                <i className={`fas ${event.type === 'COLLAB' ? 'fa-microphone-lines' : 'fa-headphones'} text-2xl opacity-40 group-hover:opacity-100 transition-opacity`}></i>
              </div>

              <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white leading-tight group-hover:text-indigo-400 transition-colors">
                {event.title}
              </h3>

              <p className="text-zinc-400 text-sm font-medium leading-relaxed max-w-md">
                {event.description}
              </p>

              <div className="flex items-center gap-4 text-[10px] font-black text-zinc-500 uppercase tracking-widest pt-4 border-t border-white/5">
                <div className="flex items-center gap-2"><i className="fas fa-calendar"></i> Hôm nay</div>
                <div className="flex items-center gap-2"><i className="fas fa-location-dot"></i> Sảnh Chính</div>
              </div>

              <button className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                Tham gia ngay
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampusEvents;
