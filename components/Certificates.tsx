
import React from 'react';
import { Certificate } from '../types';

interface Props {
  certificates: Certificate[];
}

const Certificates: React.FC<Props> = ({ certificates }) => {
  return (
    <div className="space-y-10 pb-32">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter">Bảo tàng <span className="text-indigo-500">Thành tựu</span></h1>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Nơi lưu giữ những nỗ lực phi thường của bạn</p>
        </div>
        <div className="glass-card px-6 py-3 rounded-2xl flex items-center gap-3 border-amber-500/20 shadow-lg">
           <i className="fas fa-medal text-amber-500"></i>
           <span className="text-[10px] font-black uppercase text-white tracking-widest">Tổng số: {certificates.length}</span>
        </div>
      </header>

      {certificates.length === 0 ? (
        <div className="glass-card p-20 rounded-[48px] text-center border-dashed border-2 border-white/10">
           <i className="fas fa-scroll text-6xl text-zinc-800 mb-6"></i>
           <p className="text-zinc-500 font-black uppercase tracking-widest">Bạn chưa có chứng chỉ nào. Đạt cấp 25 để nhận chứng chỉ xuất sắc!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map(cert => (
            <div 
              key={cert.id} 
              className={`glass-card p-8 rounded-[40px] relative overflow-hidden group hover:scale-[1.05] transition-all duration-500 ${
                cert.tier === 'Legendary' ? 'cert-hologram scale-105' : ''
              }`}
            >
              {cert.tier === 'Legendary' && (
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br from-amber-400 to-rose-600 rounded-full flex items-center justify-center text-white text-xs font-black rotate-12 shadow-2xl z-20">
                  NEW
                </div>
              )}
              
              <div className={`absolute inset-0 opacity-10 ${
                cert.tier === 'Legendary' ? 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500' :
                cert.tier === 'Gold' ? 'bg-amber-500' : 'bg-indigo-500'
              }`}></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-10">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-xl transition-transform group-hover:rotate-6 ${
                    cert.tier === 'Legendary' ? 'bg-gradient-to-br from-white to-zinc-300 text-indigo-900' :
                    cert.tier === 'Gold' ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-800 text-white'
                  }`}>
                    <i className={`fas ${cert.tier === 'Legendary' ? 'fa-crown' : 'fa-award'}`}></i>
                  </div>
                  <span className="text-[10px] font-black uppercase text-zinc-500">{cert.date}</span>
                </div>
                
                <h3 className={`text-xl font-black italic uppercase text-white mb-2 tracking-tighter ${
                  cert.tier === 'Legendary' ? 'fire-text' : ''
                }`}>
                  {cert.title}
                </h3>
                
                <p className={`text-[10px] font-black uppercase tracking-widest mb-6 ${
                  cert.tier === 'Legendary' ? 'text-amber-400' :
                  cert.tier === 'Gold' ? 'text-amber-500' : 'text-indigo-400'
                }`}>
                  XẾP LOẠI: {cert.tier} • {cert.score} ĐIỂM
                </p>

                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-6">
                   <div className={`h-full transition-all duration-1000 ${
                     cert.tier === 'Legendary' ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500' : 'bg-indigo-500'
                   }`} style={{width: '100%'}}></div>
                </div>

                <div className="flex items-center gap-2">
                   <div className={`w-2 h-2 rounded-full animate-pulse ${
                     cert.tier === 'Legendary' ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]' : 'bg-emerald-500'
                   }`}></div>
                   <span className="text-[9px] font-black text-zinc-600 uppercase">Xác thực bởi Nexus Core AI</span>
                </div>
              </div>

              {/* Decorative elements for Legendary */}
              {cert.tier === 'Legendary' && (
                <div className="absolute bottom-4 right-4 opacity-20 text-6xl group-hover:scale-125 transition-transform">
                   <i className="fas fa-star text-amber-500"></i>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Certificates;
