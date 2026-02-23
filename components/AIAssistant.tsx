
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Task, Event } from '../types';

interface Props {
  tasks: Task[];
  events: Event[];
  onAddTask: (title: string, priority: 'LOW' | 'MEDIUM' | 'HIGH') => void;
}

interface Message {
  role: 'user' | 'ai';
  text: string;
}

const AIAssistant: React.FC<Props> = ({ tasks, events, onAddTask }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: 'Chào Cóc Đà Nẵng! Mình là Mentor FPT AI. Bạn cần hỗ trợ gì về lịch học, bài tập hay tìm quán bún chả cá ngon quanh Campus hôm nay không?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Bạn là "Mentor Cóc Vàng" - Trợ lý AI ưu việt dành riêng cho sinh viên Đại học FPT Campus Đà Nẵng. 
      Nhiệm vụ: Tư vấn học tập, giải đáp kiến thức, hỗ trợ đời sống sinh viên. 
      Phong cách: Năng động, chuyên nghiệp, thỉnh thoảng sử dụng các thuật ngữ FPT và giọng điệu thân thiện miền Trung (Đà Nẵng).
      Biết về các địa điểm nổi tiếng như: Cầu Rồng, Ngũ Hành Sơn, quán ăn gần trường ở Ngũ Hành Sơn.
      
      Dữ liệu người dùng:
      - Nhiệm vụ: ${tasks.map(t => t.title).join(', ')}
      - Sự kiện: ${events.map(e => e.title).join(', ')}
      
      Câu hỏi của sinh viên: "${userMsg}"
      Hãy trả lời ngắn gọn, súc tích, dễ hiểu (< 100 từ).`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || 'Mình hơi bị lag một tí, bạn hỏi lại được không?' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Oops! Bộ não Cóc đang bảo trì. Hãy thử lại sau nhé!' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[60] flex flex-col items-end gap-4">
      {isOpen && (
        <div className="w-96 glass-card rounded-[40px] shadow-2xl border-orange-500/30 overflow-hidden flex flex-col h-[550px] bg-zinc-950/95 animate-in slide-in-from-bottom-10">
          <header className="p-6 bg-orange-600/10 border-b border-white/5 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
              <span className="text-xs font-black uppercase text-orange-500 tracking-widest">Mentor Cóc Đà Nẵng AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white"><i className="fas fa-times"></i></button>
          </header>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-xs font-medium leading-relaxed ${
                  m.role === 'user' ? 'bg-orange-600 text-white rounded-tr-none' : 'bg-zinc-800 text-zinc-300 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-zinc-800 p-4 rounded-3xl rounded-tl-none flex gap-1">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef}></div>
          </div>

          <div className="p-4 bg-zinc-900/50 border-t border-white/5 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="GPA, môn học, hay bún chả cá?"
              className="flex-1 bg-white/5 px-6 py-3 rounded-2xl outline-none text-xs text-white focus:ring-1 ring-orange-500/50"
            />
            <button 
              onClick={handleSend}
              className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white hover:bg-orange-500 transition-all"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-18 h-18 bg-orange-600 rounded-full shadow-2xl shadow-orange-600/40 flex items-center justify-center text-2xl transition-all hover:scale-110 active:scale-95 group relative"
      >
        <i className="fas fa-frog text-white group-hover:rotate-12 transition-transform"></i>
        <div className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-20"></div>
      </button>
    </div>
  );
};

export default AIAssistant;
