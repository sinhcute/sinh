
import React, { useState, useRef } from 'react';
import { geminiService } from '../services/geminiService';

const AIStudio: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setLoading(true);
    setError(null);
    try {
      const result = await geminiService.editImage(image, 'image/png', prompt);
      if (result) setEditedImage(result);
      else setError("Không thể chuyển đổi. Thử lại với mô tả rõ ràng hơn.");
    } catch (err) {
      setError("Lỗi kết nối bộ não Gemini.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-32">
      <div className="relative p-10 glass rounded-[40px] overflow-hidden border-none shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl lg:text-5xl font-black tracking-tighter mb-3 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
              STUDIO PHÙ THỦY <span className="text-indigo-500">AI</span>
            </h1>
            <p className="text-zinc-400 font-medium max-w-md">Biến trí tưởng tượng thành hiện thực với sức mạnh của Gemini 2.5 Flash.</p>
          </div>
          <div className="flex gap-4">
            <div className="glass px-6 py-3 rounded-2xl text-center">
              <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Model</p>
              <p className="font-bold text-indigo-400">Gemini 2.5-F</p>
            </div>
            <div className="glass px-6 py-3 rounded-2xl text-center">
              <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Speed</p>
              <p className="font-bold text-emerald-400">~2.4s</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-600/10 to-transparent -z-10"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Editor Box */}
        <div className="space-y-6">
          <div className={`relative glass rounded-[32px] min-h-[450px] flex items-center justify-center p-4 transition-all ${loading ? 'scanning' : ''}`}>
            {image ? (
              <div className="w-full h-full relative group">
                <img src={image} alt="Input" className="w-full h-[400px] object-contain rounded-2xl" />
                <button onClick={() => setImage(null)} className="absolute top-4 right-4 w-10 h-10 glass bg-rose-500/20 text-rose-500 rounded-full hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center">
                  <i className="fas fa-times"></i>
                </button>
              </div>
            ) : (
              <div onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center cursor-pointer group">
                <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 group-hover:bg-indigo-600/20 transition-all text-indigo-500 shadow-xl">
                  <i className="fas fa-image-polaroid"></i>
                </div>
                <p className="font-bold text-lg text-white">Thả ảnh vào đây</p>
                <p className="text-zinc-500 text-sm mt-1 uppercase tracking-widest font-black">Chạm để tải lên</p>
              </div>
            )}
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
          </div>

          <div className="glass p-2 rounded-[28px] flex gap-2">
            <input 
              type="text"
              placeholder="Nhập phép thuật... (VD: 'Thêm râu quai nón')"
              className="flex-1 bg-transparent px-6 py-4 outline-none text-white font-medium"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
            />
            <button 
              onClick={handleEdit}
              disabled={!image || !prompt || loading}
              className="px-8 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 disabled:opacity-20 transition-all"
            >
              {loading ? <i className="fas fa-sync fa-spin"></i> : 'CAST SPEL'}
            </button>
          </div>
          {error && <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-500 rounded-2xl text-xs font-bold"><i className="fas fa-info-circle mr-2"></i>{error}</div>}
        </div>

        {/* Output Box */}
        <div className="relative glass rounded-[32px] min-h-[450px] flex items-center justify-center p-4 overflow-hidden">
          {editedImage ? (
            <div className="w-full h-full flex flex-col items-center">
              <img src={editedImage} alt="Magic Output" className="w-full h-[400px] object-contain rounded-2xl" />
              <div className="flex gap-4 mt-6">
                <a href={editedImage} download="magic.png" className="glass px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                  <i className="fas fa-download mr-2"></i> Lưu về máy
                </a>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <i className="fas fa-sparkles text-6xl text-zinc-800"></i>
                {loading && <i className="fas fa-wand-magic-sparkles text-4xl text-indigo-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse"></i>}
              </div>
              <p className="text-zinc-600 font-black uppercase tracking-[0.3em] text-[10px]">Đang chờ phép thuật...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIStudio;
