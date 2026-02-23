
import React from 'react';
import { ExcitingEvent } from '../types';
import { motion } from 'motion/react';

interface Props {
  events: ExcitingEvent[];
  onParticipate: (event: ExcitingEvent) => void;
  trainingPoints: number;
}

const ExcitingEvents: React.FC<Props> = ({ events, onParticipate, trainingPoints }) => {
  const getIcon = (type: ExcitingEvent['type']) => {
    switch (type) {
      case 'MUSIC': return 'fa-music';
      case 'IT_TOURNAMENT': return 'fa-code';
      case 'SPORTS': return 'fa-volleyball';
      case 'GAME': return 'fa-gamepad';
      default: return 'fa-calendar-star';
    }
  };

  const getColor = (type: ExcitingEvent['type']) => {
    switch (type) {
      case 'MUSIC': return 'text-rose-500 bg-rose-500/10';
      case 'IT_TOURNAMENT': return 'text-indigo-500 bg-indigo-500/10';
      case 'SPORTS': return 'text-emerald-500 bg-emerald-500/10';
      case 'GAME': return 'text-amber-500 bg-amber-500/10';
      default: return 'text-zinc-500 bg-zinc-500/10';
    }
  };

  return (
    <div className="space-y-12 pb-32">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-5xl font-black italic uppercase tracking-tighter">
            SỰ KIỆN <span className="text-rose-500">HẤP DẪN</span>
          </h1>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Cập nhật hoạt động Campus - Tích lũy điểm rèn luyện</p>
        </div>
        <div className="glass-card px-8 py-4 rounded-3xl flex items-center gap-4 border-rose-500/30 shadow-xl">
          <div className="w-12 h-12 bg-rose-600/20 rounded-2xl flex items-center justify-center text-rose-500 text-xl">
            <i className="fas fa-star"></i>
          </div>
          <div className="text-right">
            <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Điểm rèn luyện</p>
            <p className="text-2xl font-black text-white italic">{trainingPoints.toLocaleString()} <span className="text-rose-500">DRL</span></p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {events.map((event, index) => (
          <motion.div 
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card rounded-[48px] overflow-hidden group border-white/5 hover:border-rose-500/30 transition-all"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={event.image || `https://picsum.photos/seed/${event.id}/800/600`} 
                alt={event.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
              <div className={`absolute top-6 left-6 px-4 py-2 rounded-xl flex items-center gap-2 ${getColor(event.type)}`}>
                <i className={`fas ${getIcon(event.type)}`}></i>
                <span className="text-[10px] font-black uppercase tracking-widest">{event.type}</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-black italic uppercase text-white tracking-tight group-hover:text-rose-400 transition-colors">
                  {event.title}
                </h3>
              </div>
            </div>
            
            <div className="p-8 space-y-6">
              <p className="text-zinc-400 text-sm font-medium leading-relaxed line-clamp-2">
                {event.description}
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-zinc-500">
                  <i className="fas fa-calendar-day text-rose-500"></i>
                  <span className="text-[10px] font-black uppercase tracking-widest">{event.date}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-500">
                  <i className="fas fa-location-dot text-rose-500"></i>
                  <span className="text-[10px] font-black uppercase tracking-widest">{event.location}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <i className="fas fa-plus-circle text-emerald-500"></i>
                  <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">+{event.trainingPoints} Điểm rèn luyện</span>
                </div>
                <button 
                  onClick={() => onParticipate(event)}
                  className="px-8 py-3 bg-white/5 hover:bg-rose-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border border-white/10 hover:border-rose-500"
                >
                  ĐĂNG KÝ THAM GIA
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-card p-12 rounded-[56px] bg-gradient-to-br from-rose-600/10 to-transparent border-dashed border-2 border-rose-500/20 text-center">
        <h3 className="text-2xl font-black italic uppercase text-white mb-4">Đổi thưởng điểm rèn luyện</h3>
        <p className="text-zinc-500 text-sm max-w-lg mx-auto mb-8 font-medium italic">
          "Tích lũy điểm rèn luyện từ các hoạt động ngoại khóa để đổi lấy các phần quà độc quyền: Voucher Phúc Long, Thẻ gửi xe tháng, và Giấy khen Sinh viên ưu tú!"
        </p>
        <div className="flex justify-center gap-6">
          <div className="glass-card px-6 py-4 rounded-3xl border-rose-500/20">
            <p className="text-[8px] font-black text-zinc-500 uppercase mb-1">Cần thiết cho</p>
            <p className="text-white font-black uppercase italic text-xs">Học bổng FPT</p>
          </div>
          <div className="glass-card px-6 py-4 rounded-3xl border-rose-500/20">
            <p className="text-[8px] font-black text-zinc-500 uppercase mb-1">Cần thiết cho</p>
            <p className="text-white font-black uppercase italic text-xs">Xét tốt nghiệp</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExcitingEvents;
