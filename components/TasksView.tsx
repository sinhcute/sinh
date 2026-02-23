
import React from 'react';
import { Task } from '../types';

interface TasksViewProps {
  tasks: Task[];
  onTaskUpdate?: (id: string, updates: Partial<Task>) => void;
}

const TasksView: React.FC<TasksViewProps> = ({ tasks, onTaskUpdate }) => {
  const columns: { title: string; status: Task['status']; color: string }[] = [
    { title: 'Chờ thực hiện', status: 'TODO', color: 'border-zinc-800' },
    { title: 'Đang làm', status: 'DOING', color: 'border-indigo-500/30' },
    { title: 'Đã xong', status: 'DONE', color: 'border-emerald-500/30' }
  ];

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'HIGH': return 'text-rose-500 bg-rose-500/10';
      case 'MEDIUM': return 'text-amber-500 bg-amber-500/10';
      default: return 'text-zinc-500 bg-zinc-500/10';
    }
  };

  const isUrgent = (task: Task) => {
    if (!task.deadline || task.status === 'DONE') return false;
    const now = new Date();
    const diff = task.deadline.getTime() - now.getTime();
    return diff > 0 && diff < 2 * 60 * 60 * 1000; // Less than 2 hours
  };

  return (
    <div className="space-y-10 pb-32">
      <header>
        <h1 className="text-4xl font-black tracking-tighter italic uppercase">Quản lý <span className="text-indigo-500">Nhiệm vụ</span></h1>
        <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Phân loại & Theo dõi tiến độ học tập</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {columns.map(col => (
          <div key={col.status} className="space-y-6">
            <div className={`flex items-center justify-between p-4 border-b-2 ${col.color}`}>
              <h2 className="font-black uppercase text-xs tracking-widest text-zinc-400">{col.title}</h2>
              <span className="bg-zinc-800 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                {tasks.filter(t => t.status === col.status).length}
              </span>
            </div>

            <div className="space-y-4">
              {tasks.filter(t => t.status === col.status).map(task => (
                <div key={task.id} className="glass-card p-6 rounded-[28px] group hover:scale-[1.02] transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg uppercase tracking-widest ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    {isUrgent(task) && (
                      <span className="blink-animation text-[10px] font-black uppercase tracking-widest">
                        Khẩn cấp
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors line-clamp-2 italic">
                    {task.title}
                  </h3>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-black text-zinc-600 uppercase">
                      <span>Tiến độ</span>
                      <span>{task.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-700 ${task.status === 'DONE' ? 'bg-emerald-500' : 'bg-indigo-500'}`} 
                        style={{ width: `${task.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {task.deadline && (
                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center text-[10px] font-bold text-zinc-500 uppercase">
                      <i className="fas fa-calendar-clock mr-2"></i>
                      {task.deadline.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  )}
                </div>
              ))}

              <button className="w-full py-4 border-2 border-dashed border-zinc-800 rounded-[28px] text-zinc-600 hover:text-indigo-500 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all text-[10px] font-black uppercase tracking-[0.2em]">
                + Thêm nhiệm vụ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksView;
