
import React, { useState } from 'react';
import { StudyTeam, TeamTimelineItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  teams: StudyTeam[];
  onAddTeam: (team: StudyTeam) => void;
  onUpdateTeam: (teamId: string, updates: Partial<StudyTeam>) => void;
}

const StudyTeams: React.FC<Props> = ({ teams, onAddTeam, onUpdateTeam }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamDesc, setNewTeamDesc] = useState('');
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(teams[0]?.id || null);

  const handleCreateTeam = () => {
    if (!newTeamName.trim()) return;
    const newTeam: StudyTeam = {
      id: `team-${Date.now()}`,
      name: newTeamName,
      description: newTeamDesc,
      members: ['Bạn'],
      timeline: []
    };
    onAddTeam(newTeam);
    setNewTeamName('');
    setNewTeamDesc('');
    setIsCreating(false);
    setSelectedTeamId(newTeam.id);
  };

  const selectedTeam = teams.find(t => t.id === selectedTeamId);

  const handleAddTimelineItem = (teamId: string) => {
    const title = prompt('Nhập tên deadline:');
    if (!title) return;
    const newItem: TeamTimelineItem = {
      id: `item-${Date.now()}`,
      title,
      deadline: new Date(Date.now() + 86400000 * 3), // Default 3 days later
      status: 'TODO'
    };
    const team = teams.find(t => t.id === teamId);
    if (team) {
      onUpdateTeam(teamId, { timeline: [...team.timeline, newItem] });
    }
  };

  const toggleTimelineItem = (teamId: string, itemId: string) => {
    const team = teams.find(t => t.id === teamId);
    if (team) {
      const newTimeline = team.timeline.map(item => 
        item.id === itemId ? { ...item, status: item.status === 'TODO' ? 'DONE' : 'TODO' } : item
      );
      onUpdateTeam(teamId, { timeline: newTimeline });
    }
  };

  return (
    <div className="space-y-10 pb-32">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter">TỔ ĐỘI <span className="text-orange-500">CÙNG TIẾN</span></h1>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Kết bạn học tập - Chinh phục Deadline</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="px-6 py-3 bg-orange-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-orange-500 transition-all shadow-lg shadow-orange-600/20"
        >
          + LẬP TEAM MỚI
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Team List Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-4">Danh sách Team</h2>
          {teams.length === 0 ? (
            <div className="glass-card p-8 rounded-3xl text-center border-dashed border-2 border-white/5">
              <p className="text-zinc-600 text-[10px] font-bold uppercase">Chưa có team nào</p>
            </div>
          ) : (
            teams.map(team => (
              <button
                key={team.id}
                onClick={() => setSelectedTeamId(team.id)}
                className={`w-full text-left p-6 rounded-3xl transition-all border ${
                  selectedTeamId === team.id 
                  ? 'bg-orange-600/10 border-orange-500/50 shadow-lg' 
                  : 'glass-card border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-black text-white uppercase italic text-sm">{team.name}</h3>
                  <span className="text-[8px] bg-zinc-800 px-2 py-0.5 rounded text-zinc-400">{team.members.length} thành viên</span>
                </div>
                <p className="text-[10px] text-zinc-500 line-clamp-1">{team.description}</p>
              </button>
            ))
          )}
        </div>

        {/* Team Details & Timeline */}
        <div className="lg:col-span-8">
          {selectedTeam ? (
            <motion.div 
              key={selectedTeam.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-10 rounded-[48px] border-orange-500/10 min-h-[500px]"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h2 className="text-3xl font-black italic uppercase text-white mb-2">{selectedTeam.name}</h2>
                  <p className="text-zinc-500 text-sm font-medium">{selectedTeam.description}</p>
                </div>
                <div className="flex -space-x-3">
                  {selectedTeam.members.map((m, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-zinc-800 border-2 border-zinc-900 flex items-center justify-center text-[10px] font-black text-white shadow-lg">
                      {m[0]}
                    </div>
                  ))}
                  <button className="w-10 h-10 rounded-full bg-orange-600 border-2 border-zinc-900 flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform">
                    <i className="fas fa-plus text-[10px]"></i>
                  </button>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black uppercase text-orange-500 tracking-widest">Team Timeline</h3>
                  <button 
                    onClick={() => handleAddTimelineItem(selectedTeam.id)}
                    className="text-[10px] font-black text-zinc-400 hover:text-white transition-colors"
                  >
                    + THÊM DEADLINE
                  </button>
                </div>

                <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-800">
                  {selectedTeam.timeline.length === 0 ? (
                    <p className="text-zinc-600 text-xs italic">Chưa có hoạt động nào trong timeline.</p>
                  ) : (
                    selectedTeam.timeline.map(item => (
                      <div key={item.id} className="relative">
                        <button 
                          onClick={() => toggleTimelineItem(selectedTeam.id, item.id)}
                          className={`absolute -left-[31px] top-1 w-6 h-6 rounded-full border-4 border-zinc-950 z-10 flex items-center justify-center transition-all ${
                            item.status === 'DONE' ? 'bg-emerald-500' : 'bg-zinc-800'
                          }`}
                        >
                          {item.status === 'DONE' && <i className="fas fa-check text-[8px] text-white"></i>}
                        </button>
                        <div className={`p-6 rounded-3xl border transition-all ${
                          item.status === 'DONE' ? 'bg-emerald-500/5 border-emerald-500/20 opacity-60' : 'glass-card border-white/5'
                        }`}>
                          <div className="flex justify-between items-center">
                            <h4 className={`font-bold text-sm ${item.status === 'DONE' ? 'text-zinc-500 line-through' : 'text-white'}`}>
                              {item.title}
                            </h4>
                            <span className="text-[9px] font-black text-zinc-500 uppercase">
                              {item.deadline.toLocaleDateString('vi-VN')}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card p-20 rounded-[48px] text-center border-dashed border-2 border-white/5 flex flex-col items-center justify-center min-h-[500px]">
              <i className="fas fa-users text-6xl text-zinc-800 mb-6"></i>
              <p className="text-zinc-500 font-black uppercase tracking-widest">Chọn một team để xem chi tiết hoặc lập team mới</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Team Modal */}
      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-xl">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card p-10 rounded-[48px] max-w-md w-full border-orange-500/30"
            >
              <h2 className="text-2xl font-black italic uppercase text-white mb-8">Lập Team Mới</h2>
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2 block">Tên Team</label>
                  <input 
                    type="text" 
                    value={newTeamName}
                    onChange={(e) => setNewTeamName(e.target.value)}
                    placeholder="VD: Chiến thần Java"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-orange-500 transition-all"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2 block">Mô tả</label>
                  <textarea 
                    value={newTeamDesc}
                    onChange={(e) => setNewTeamDesc(e.target.value)}
                    placeholder="Mục tiêu của team là gì?"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-orange-500 transition-all h-32 resize-none"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => setIsCreating(false)}
                    className="flex-1 py-4 glass-card rounded-2xl font-black text-[10px] uppercase tracking-widest text-zinc-500 hover:text-white transition-all"
                  >
                    HỦY
                  </button>
                  <button 
                    onClick={handleCreateTeam}
                    className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-orange-500 transition-all shadow-lg shadow-orange-600/20"
                  >
                    TẠO TEAM
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudyTeams;
