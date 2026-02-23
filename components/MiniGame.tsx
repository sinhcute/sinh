
import React, { useState, useEffect, useRef } from 'react';

interface Props {
  onWin: (gold: number, xp: number) => void;
}

const MiniGame: React.FC<Props> = ({ onWin }) => {
  const [gameMode, setGameMode] = useState<'CATCH' | 'QUIZ' | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [pos, setPos] = useState(50); // Player position in %
  const [items, setItems] = useState<{ id: number; x: number; y: number; type: 'gold' | 'deadline' }[]>([]);
  const gameRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);

  // Quiz State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const QUIZ_QUESTIONS = [
    {
      q: "Trong Java, từ khóa nào dùng để kế thừa một class?",
      options: ["implements", "extends", "inherit", "using"],
      a: 1
    },
    {
      q: "Độ phức tạp thời gian của thuật toán sắp xếp nhanh (Quick Sort) trong trường hợp trung bình là?",
      options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
      a: 1
    },
    {
      q: "Giao thức nào hoạt động ở tầng Transport trong mô hình OSI?",
      options: ["HTTP", "IP", "TCP", "DNS"],
      a: 2
    },
    {
      q: "Trong SQL, câu lệnh nào dùng để xóa toàn bộ dữ liệu trong bảng mà không xóa cấu trúc bảng?",
      options: ["DELETE", "DROP", "TRUNCATE", "REMOVE"],
      a: 2
    },
    {
      q: "Đâu là một framework của JavaScript?",
      options: ["Django", "Laravel", "React", "Spring"],
      a: 2
    },
    {
      q: "Trong Git, lệnh nào dùng để tải code từ repository về máy local?",
      options: ["git push", "git pull", "git commit", "git add"],
      a: 1
    },
    {
      q: "Ngôn ngữ nào thường được dùng để lập trình ứng dụng iOS native?",
      options: ["Java", "Swift", "Kotlin", "C#"],
      a: 1
    },
    {
      q: "Trong HTML, thẻ nào dùng để tạo một danh sách không thứ tự?",
      options: ["<ol>", "<li>", "<ul>", "<list>"],
      a: 2
    },
    {
      q: "Đâu là một hệ quản trị cơ sở dữ liệu NoSQL?",
      options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
      a: 2
    },
    {
      q: "Trong CSS, thuộc tính nào dùng để thay đổi màu chữ?",
      options: ["background-color", "font-color", "color", "text-color"],
      a: 2
    }
  ];

  const startCatchGame = () => {
    setGameMode('CATCH');
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(30);
    setItems([]);
  };

  const startQuizGame = () => {
    setGameMode('QUIZ');
    setIsPlaying(true);
    setCurrentQuestion(0);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const handleAnswer = (index: number) => {
    if (index === QUIZ_QUESTIONS[currentQuestion].a) {
      setQuizScore(s => s + 1);
    }

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(c => c + 1);
    } else {
      setQuizFinished(true);
      setIsPlaying(false);
      const finalScore = quizScore + (index === QUIZ_QUESTIONS[currentQuestion].a ? 1 : 0);
      if (finalScore >= 8) {
        onWin(10000, 1000); // 10000 gold reward for score >= 8
      } else {
        onWin(finalScore * 100, finalScore * 50);
      }
    }
  };

  useEffect(() => {
    if (!isPlaying || gameMode !== 'CATCH') return;

    const interval = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setIsPlaying(false);
          onWin(score * 10, score * 5);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    const spawnInterval = setInterval(() => {
      setItems(prev => [
        ...prev,
        {
          id: Math.random(),
          x: Math.random() * 90 + 5,
          y: -10,
          type: Math.random() > 0.3 ? 'gold' : 'deadline'
        }
      ]);
    }, 600);

    return () => {
      clearInterval(interval);
      clearInterval(spawnInterval);
    };
  }, [isPlaying, score, gameMode]);

  useEffect(() => {
    if (!isPlaying || gameMode !== 'CATCH') return;

    const update = () => {
      setItems(prev => {
        const next = prev.map(item => ({ ...item, y: item.y + 1.5 })).filter(item => item.y < 110);
        
        // Collision detection
        next.forEach((item, idx) => {
          if (item.y > 85 && item.y < 95 && Math.abs(item.x - pos) < 10) {
            if (item.type === 'gold') setScore(s => s + 1);
            else setScore(s => Math.max(0, s - 5));
            next.splice(idx, 1);
          }
        });

        return next;
      });
      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [isPlaying, pos, gameMode]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!gameRef.current || gameMode !== 'CATCH') return;
    const rect = gameRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(90, Math.max(10, x)));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-32">
      <header className="text-center">
        <h1 className="text-4xl font-black italic uppercase tracking-tighter">GAME: <span className="text-orange-500">CÓC VÀNG CHINH PHỤC</span></h1>
        <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2 italic">Rèn luyện kỹ năng - Tích lũy tài sản</p>
      </header>

      {!isPlaying && !quizFinished ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Catch Game Entry */}
          <div className="glass-card p-12 rounded-[48px] text-center border-orange-500/20 hover:border-orange-500/50 transition-all group">
            <div className="w-24 h-24 bg-orange-600/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border-2 border-orange-500/30 group-hover:scale-110 transition-transform">
              <i className="fas fa-coins text-4xl text-orange-500"></i>
            </div>
            <h3 className="text-xl font-black text-white uppercase italic mb-4">Cóc Vàng Hứng Gold</h3>
            <p className="text-zinc-500 text-xs mb-8">Né Deadline, hứng đồng vàng để nhận XP và Gold.</p>
            <button 
              onClick={startCatchGame}
              className="w-full py-4 bg-orange-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-orange-500 transition-all"
            >
              CHƠI NGAY
            </button>
          </div>

          {/* Quiz Game Entry */}
          <div className="glass-card p-12 rounded-[48px] text-center border-indigo-500/20 hover:border-indigo-500/50 transition-all group">
            <div className="w-24 h-24 bg-indigo-600/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border-2 border-indigo-500/30 group-hover:scale-110 transition-transform">
              <i className="fas fa-brain text-4xl text-indigo-500"></i>
            </div>
            <h3 className="text-xl font-black text-white uppercase italic mb-4">Đấu Trường Kiến Thức</h3>
            <p className="text-zinc-500 text-xs mb-8">Trả lời đúng 8/10 câu hỏi chuyên ngành để nhận 10,000 Gold!</p>
            <button 
              onClick={startQuizGame}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-500 transition-all"
            >
              THỬ THÁCH NGAY
            </button>
          </div>
        </div>
      ) : isPlaying && gameMode === 'CATCH' ? (
        <div 
          ref={gameRef}
          onMouseMove={handleMouseMove}
          className="relative w-full h-[600px] glass-card rounded-[60px] overflow-hidden cursor-none border-orange-500/30 shadow-[0_0_50px_rgba(249,115,22,0.1)]"
        >
          <div className="absolute top-8 left-8 z-20 flex gap-8">
            <div className="text-left">
              <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Thời gian</p>
              <p className="text-3xl font-black text-white italic">{timeLeft}s</p>
            </div>
            <div className="text-left">
              <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Điểm số</p>
              <p className="text-3xl font-black text-orange-500 italic">{score}</p>
            </div>
          </div>

          {items.map(item => (
            <div 
              key={item.id} 
              className="absolute transition-transform duration-100 ease-linear"
              style={{ left: `${item.x}%`, top: `${item.y}%`, transform: 'translate(-50%, -50%)' }}
            >
              <i className={`fas ${item.type === 'gold' ? 'fa-coins text-amber-500 text-3xl' : 'fa-skull text-rose-600 text-4xl animate-pulse'} drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]`}></i>
            </div>
          ))}

          <div 
            className="absolute bottom-10 transition-all duration-75 ease-out"
            style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}
          >
            <div className="relative">
              <i className="fas fa-frog text-6xl text-orange-500 filter drop-shadow(0 0 15px rgba(249, 115, 22, 0.5))"></i>
              <div className="absolute -top-4 -right-2 bg-zinc-900 border border-white/10 rounded-full w-8 h-8 flex items-center justify-center text-[10px] font-black text-white animate-bounce">
                A+
              </div>
            </div>
          </div>

          <div className="absolute inset-0 border-4 border-orange-500/10 pointer-events-none rounded-[60px]"></div>
        </div>
      ) : isPlaying && gameMode === 'QUIZ' ? (
        <div className="glass-card p-12 rounded-[48px] border-indigo-500/30 max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Câu hỏi {currentQuestion + 1} / {QUIZ_QUESTIONS.length}</span>
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Đúng: {quizScore}</span>
          </div>
          <h2 className="text-2xl font-black text-white mb-10 leading-tight italic">
            {QUIZ_QUESTIONS[currentQuestion].q}
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {QUIZ_QUESTIONS[currentQuestion].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className="w-full text-left p-6 glass-card border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/5 rounded-2xl transition-all text-sm font-bold text-zinc-300 hover:text-white"
              >
                <span className="inline-block w-8 h-8 bg-zinc-800 rounded-lg text-center leading-8 mr-4 text-zinc-500">{String.fromCharCode(65 + idx)}</span>
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : quizFinished ? (
        <div className="glass-card p-20 rounded-[60px] text-center border-indigo-500/30 max-w-2xl mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent pointer-events-none"></div>
          <div className="relative z-10 space-y-8">
            <div className={`w-32 h-32 rounded-full flex items-center justify-center mx-auto border-4 shadow-2xl ${quizScore >= 8 ? 'bg-emerald-600/10 border-emerald-500' : 'bg-rose-600/10 border-rose-500'}`}>
              <i className={`fas ${quizScore >= 8 ? 'fa-trophy text-emerald-500' : 'fa-circle-xmark text-rose-500'} text-5xl animate-bounce`}></i>
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-white uppercase italic tracking-widest">Kết quả: {quizScore}/{QUIZ_QUESTIONS.length}</h2>
              <p className="text-zinc-500 font-medium max-w-md mx-auto">
                {quizScore >= 8 
                  ? "Tuyệt vời! Bạn đã chứng minh được kiến thức chuyên sâu của mình. Nhận ngay 10,000 Gold thưởng!" 
                  : `Bạn cần ít nhất 8 câu đúng để nhận thưởng lớn. Hãy cố gắng hơn ở lần sau nhé!`}
              </p>
            </div>
            <button 
              onClick={() => { setQuizFinished(false); setGameMode(null); }}
              className="px-16 py-6 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-full font-black text-sm uppercase tracking-[0.4em] shadow-xl shadow-indigo-600/30 hover:scale-105 transition-all"
            >
              QUAY LẠI MENU
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default MiniGame;
