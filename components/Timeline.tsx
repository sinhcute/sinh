
import React, { useState } from 'react';
import { TimelineItem, TimelineCategory } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const Timeline: React.FC = () => {
  const [filter, setFilter] = useState<TimelineCategory | 'ALL'>('ALL');

  const timelineData: TimelineItem[] = [
    {
      id: '1',
      title: 'Hoàn thành Báo cáo OJT',
      description: 'Đã nộp báo cáo thực tập kỳ Summer 2024 đúng hạn với đánh giá xuất sắc.',
      timestamp: new Date('2024-05-20T14:30:00'),
      category: 'ACADEMIC',
      icon: 'fa-file-signature',
      color: 'text-blue-400',
      impact: { xp: 500, gold: 1000 }
    },
    {
      id: '2',
      title: 'Đạt danh hiệu Cóc Tinh Anh',
      description: 'Chính thức thăng hạng sau khi tích lũy đủ 5000 XP trong học kỳ.',
      timestamp: new Date('2024-05-18T09:00:00'),
      category: 'ACHIEVEMENT',
      icon: 'fa-crown',
      color: 'text-amber-400',
      impact: { xp: 1000, gold: 2000, diamonds: 5 }
    },
    {
      id: '3',
      title: 'Tham gia Workshop AI & Future',
      description: 'Tham gia buổi chia sẻ về tương lai của AI tại campus Đà Nẵng.',
      timestamp: new Date('2024-05-15T15:00:00'),
      category: 'SOCIAL',
      icon: 'fa-users',
      color: 'text-purple-400',
      impact: { xp: 200 }
    },
    {
      id: '4',
      title: 'Chuỗi 10 ngày học tập tập trung',
      description: 'Duy trì thói quen học tập liên tục trong 10 ngày qua Focus Mode.',
      timestamp: new Date('2024-05-10T22:00:00'),
      category: 'PERSONAL',
      icon: 'fa-fire',
      color: 'text-orange-500',
      impact: { xp: 300, gold: 500 }
    },
    {
      id: '5',
      title: 'Hệ thống bảo trì định kỳ',
      description: 'Hệ thống Nexus Study Pro đã được cập nhật lên phiên bản 2.5.0.',
      timestamp: new Date('2024-05-05T03:00:00'),
      category: 'SYSTEM',
      icon: 'fa-cog',
      color: 'text-zinc-500',
    }
  ];

  const categories: { id: TimelineCategory | 'ALL', label: string, icon: string }[] = [
    { id: 'ALL', label: 'Tất cả', icon: 'fa-list-ul' },
    { id: 'ACADEMIC', label: 'Học tập', icon: 'fa-graduation-cap' },
    { id: 'ACHIEVEMENT', label: 'Thành tựu', icon: 'fa-trophy' },
    { id: 'SOCIAL', label: 'Hoạt động', icon: 'fa-users' },
    { id: 'PERSONAL', label: 'Cá nhân', icon: 'fa-user' },
    { id: 'SYSTEM', label: 'Hệ thống', icon: 'fa-server' },
  ];

  const filteredData = filter === 'ALL' 
    ? timelineData 
    : timelineData.filter(item => item.category === filter);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black italic uppercase text-white tracking-tighter">
            Dòng thời gian <span className="text-orange-500">Cóc Vàng</span>
          </h2>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.3em] mt-2">
            Lịch sử hoạt động và thành tựu của bạn tại FPT
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border ${
                filter === cat.id 
                ? 'bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-500/20' 
                : 'bg-zinc-900/50 border-white/5 text-zinc-500 hover:border-orange-500/30 hover:text-orange-400'
              }`}
            >
              <i className={`fas ${cat.icon}`}></i>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/50 via-zinc-800 to-transparent"></div>

        <div className="space-y-12 relative">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-8 group"
              >
                {/* Icon Circle */}
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl glass-card border-2 border-white/5 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:border-orange-500/50 transition-all duration-500 bg-zinc-900/80`}>
                    <i className={`fas ${item.icon} text-2xl ${item.color}`}></i>
                  </div>
                  {/* Connector Line to Circle */}
                  <div className="absolute top-1/2 -right-4 w-4 h-px bg-orange-500/30"></div>
                </div>

                {/* Content Card */}
                <div className="flex-1">
                  <div className="glass-card p-6 rounded-[32px] border-white/5 hover:border-orange-500/20 transition-all duration-500 group-hover:translate-x-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <div>
                        <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 rounded-md bg-zinc-800/50 mb-2 inline-block ${item.color}`}>
                          {item.category}
                        </span>
                        <h3 className="text-xl font-black text-white uppercase italic tracking-tight group-hover:text-orange-400 transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="text-zinc-500 font-mono text-xs">
                          {item.timestamp.toLocaleDateString('vi-VN')}
                        </p>
                        <p className="text-zinc-600 font-mono text-[10px] uppercase">
                          {item.timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>

                    <p className="text-zinc-400 text-sm leading-relaxed font-medium mb-6">
                      {item.description}
                    </p>

                    {item.impact && (
                      <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
                        {item.impact.xp && (
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                            <i className="fas fa-bolt text-blue-400 text-xs"></i>
                            <span className="text-[10px] font-black text-blue-400">+{item.impact.xp} XP</span>
                          </div>
                        )}
                        {item.impact.gold && (
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                            <i className="fas fa-coins text-amber-400 text-xs"></i>
                            <span className="text-[10px] font-black text-amber-400">+{item.impact.gold.toLocaleString()} GOLD</span>
                          </div>
                        )}
                        {item.impact.diamonds && (
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                            <i className="fas fa-gem text-cyan-400 text-xs"></i>
                            <span className="text-[10px] font-black text-cyan-400">+{item.impact.diamonds} DIAMONDS</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-20 glass-card rounded-[40px] border-dashed border-white/10">
          <i className="fas fa-ghost text-6xl text-zinc-800 mb-4"></i>
          <p className="text-zinc-500 font-bold uppercase tracking-widest">Không có hoạt động nào trong danh mục này</p>
        </div>
      )}
    </div>
  );
};

export default Timeline;
