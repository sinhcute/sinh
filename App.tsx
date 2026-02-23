
import React, { useState, useEffect } from 'react';
import { AppView, Event, Task, UserProfile, Quest, GachaItem, Certificate, FundStats, RewardItem } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TasksView from './components/TasksView';
import FocusMode from './components/FocusMode';
import AIAssistant from './components/AIAssistant';
import Fireworks from './components/Fireworks';
import DailyQuests from './components/DailyQuests';
import GachaGame from './components/GachaGame';
import Leaderboard from './components/Leaderboard';
import CampusHonor from './components/CampusHonor';
import CampusEvents from './components/CampusEvents';
import Certificates from './components/Certificates';
import LuckyTreeComponent from './components/LuckyTree';
import StudentFund from './components/StudentFund';
import AvatarCustomizer from './components/AvatarCustomizer';
import Shop from './components/Shop';
import MiniGame from './components/MiniGame';
import Timeline from './components/Timeline';
import DisciplineTournament from './components/DisciplineTournament';
import MarqueeNotification from './components/MarqueeNotification';
import FlowerCelebration from './components/FlowerCelebration';
import StudyTeams from './components/StudyTeams';
import ExcitingEvents from './components/ExcitingEvents';
import { StudyTeam, ExcitingEvent } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showLevelUpModal, setShowLevelUpModal] = useState<number | null>(null);
  const [showMarquee, setShowMarquee] = useState(false);
  const [marqueeMessage, setMarqueeMessage] = useState('');
  const [showFlowers, setShowFlowers] = useState(false);
  
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Cóc Đà Nẵng',
    level: 24,
    xp: 850,
    rank: 'Cóc Tinh Anh',
    streak: 12,
    gold: 15450,
    diamonds: 0,
    trainingPoints: 85,
    petStatus: 'HAPPY',
    inventory: [],
    avatarSeed: 'QuanDN',
    avatarOptions: { mood: 'happy', top: '', accessories: '' },
    certificates: [
      { id: 'cert-1', title: 'Chiến Thần Tập Trung', date: '10/05/2024', tier: 'Silver', score: 1200 },
    ],
    luckyTree: {
      level: 1, growth: 45, fruits: 1, totalDonated: 5000
    }
  });

  const [fundStats, setFundStats] = useState<FundStats>({
    totalGoldRaised: 1245000,
    studentsHelped: 42,
    targetGoal: 2000000
  });

  const [tasks, setTasks] = useState<Task[]>([
    { id: 't1', title: 'Báo cáo OJT Kỳ Summer', priority: 'HIGH', status: 'DOING', progress: 65 },
  ]);

  const [studyTeams, setStudyTeams] = useState<StudyTeam[]>([
    {
      id: 'team-1',
      name: 'Cóc Dev Đà Nẵng',
      description: 'Cùng nhau học React và Node.js để làm project xịn.',
      members: ['Bạn', 'Nguyễn Văn A', 'Trần Thị B'],
      timeline: [
        { id: 'tl-1', title: 'Hoàn thành UI Dashboard', deadline: new Date(), status: 'DONE' },
        { id: 'tl-2', title: 'Kết nối API Gemini', deadline: new Date(Date.now() + 86400000), status: 'TODO' },
      ]
    }
  ]);

  const [excitingEvents, setExcitingEvents] = useState<ExcitingEvent[]>([
    {
      id: 'event-1',
      title: 'ĐÊM NHẠC FPT CHILL',
      type: 'MUSIC',
      date: '25/02/2026',
      location: 'Sảnh Nexus',
      description: 'Hòa mình vào không gian âm nhạc Lofi cực chill sau giờ học.',
      trainingPoints: 10
    },
    {
      id: 'event-2',
      title: 'GIẢI ĐẤU IT: CODE WAR',
      type: 'IT_TOURNAMENT',
      date: '01/03/2026',
      location: 'Phòng Lab 202',
      description: 'Thử thách lập trình thuật toán dành cho các coder chính hiệu.',
      trainingPoints: 25
    },
    {
      id: 'event-3',
      title: 'FPT SPORTS DAY',
      type: 'SPORTS',
      date: '05/03/2026',
      location: 'Sân bóng trường',
      description: 'Ngày hội thể thao với các môn bóng đá, cầu lông, kéo co.',
      trainingPoints: 15
    }
  ]);

  useEffect(() => {
    let newRank = 'Cóc Tập Sự';
    if (profile.level >= 10) newRank = 'Cóc Năng Động';
    if (profile.level >= 20) newRank = 'Cóc Tinh Anh';
    if (profile.level >= 25) newRank = 'CÓC VÀNG';
    
    if (newRank !== profile.rank) {
      setProfile(prev => ({ ...prev, rank: newRank }));
    }

    if (profile.level >= 25 && !profile.certificates.some(c => c.id === 'milestone-25')) {
      const excellenceCert: Certificate = {
        id: 'milestone-25',
        title: 'DANH HIỆU CÓC VÀNG FPT',
        date: new Date().toLocaleDateString('vi-VN'),
        tier: 'Legendary',
        score: 9999
      };
      
      setProfile(prev => ({
        ...prev,
        certificates: [...prev.certificates, excellenceCert]
      }));
      
      triggerEpicLevelUp(profile.level);
    }
  }, [profile.level]);

  const triggerEpicLevelUp = (level: number) => {
    setShowLevelUpModal(level);
    setShowFireworks(true);
    (window as any).confetti({
      particleCount: 400,
      spread: 160,
      origin: { y: 0.5 },
      colors: ['#fbbf24', '#f59e0b', '#ffffff', '#f97316']
    });
    setTimeout(() => setShowFireworks(false), 8000);
  };

  const addRewards = (gold: number, xp: number, diamonds: number = 0) => {
    setProfile(prev => {
      let newXp = prev.xp + xp;
      let newLevel = prev.level;
      if (newXp >= 1000) {
        newLevel += 1;
        newXp %= 1000;
        triggerEpicLevelUp(newLevel);
      }
      return {
        ...prev,
        gold: prev.gold + gold,
        diamonds: prev.diamonds + diamonds,
        xp: newXp,
        level: newLevel,
        petStatus: 'FIRE'
      };
    });
    setTimeout(() => setProfile(p => ({...p, petStatus: 'HAPPY'})), 15000);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const handlePurchase = (item: RewardItem) => {
    setProfile(prev => ({
      ...prev,
      gold: prev.gold - item.price,
      inventory: [...prev.inventory, item]
    }));
  };

  const handleParticipateEvent = (event: ExcitingEvent) => {
    setProfile(prev => ({
      ...prev,
      trainingPoints: prev.trainingPoints + event.trainingPoints
    }));
    (window as any).confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#fbbf24']
    });
  };

  const handleAddTeam = (team: StudyTeam) => {
    setStudyTeams(prev => [...prev, team]);
  };

  const handleUpdateTeam = (teamId: string, updates: Partial<StudyTeam>) => {
    setStudyTeams(prev => prev.map(t => t.id === teamId ? { ...t, ...updates } : t));
  };

  const handleTournamentWin = (gold: number, certTitle: string) => {
    const newCert: Certificate = {
      id: `tournament-${Date.now()}`,
      title: certTitle,
      date: new Date().toLocaleDateString('vi-VN'),
      tier: 'Legendary',
      score: 15000
    };

    setProfile(prev => ({
      ...prev,
      gold: prev.gold + gold,
      certificates: [...prev.certificates, newCert]
    }));

    setMarqueeMessage(`CHÚC MỪNG ${profile.name.toUpperCase()} ĐÃ TRỞ THÀNH QUÁN QUÂN GIẢI ĐẤU SIÊU KỈ LUẬT - NHẬN 15,000,000 GOLD!`);
    setShowMarquee(true);
    setShowFlowers(true);

    setTimeout(() => {
      setShowMarquee(false);
      setShowFlowers(false);
    }, 15000);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row relative">
      <Fireworks active={showFireworks} />
      <MarqueeNotification message={marqueeMessage} isVisible={showMarquee} />
      <FlowerCelebration active={showFlowers} />
      
      <Sidebar 
        current={currentView} 
        onNavigate={setCurrentView} 
        profile={profile}
      />

      <main className="flex-1 p-6 lg:p-10 overflow-y-auto h-screen scroll-smooth">
        <div className="flex justify-end gap-6 mb-10">
           <div className="glass-card px-6 py-3 rounded-2xl flex items-center gap-3 border-orange-500/20 shadow-lg group hover:scale-105 transition-all cursor-pointer" onClick={() => setCurrentView(AppView.SHOP)}>
             <i className="fas fa-coins text-amber-500 group-hover:rotate-12 transition-transform"></i>
             <span className="text-sm font-black text-white">{profile.gold.toLocaleString()}</span>
           </div>
           <div className="glass-card px-6 py-3 rounded-2xl flex items-center gap-3 border-orange-500/20 shadow-lg group hover:scale-105 transition-all">
             <i className="fas fa-crown text-orange-400 group-hover:scale-125 transition-transform"></i>
             <span className="text-sm font-black text-white diamond-glow uppercase">{profile.rank}</span>
           </div>
        </div>

        {currentView === AppView.DASHBOARD && (
          <Dashboard 
            profile={profile} 
            events={[]} 
            tasks={tasks}
            onCompleteTask={() => addRewards(500, 300)}
          />
        )}
        
        {currentView === AppView.TASKS && <TasksView tasks={tasks} />}
        {currentView === AppView.QUESTS && <DailyQuests onClaim={(q) => addRewards(q.reward, q.xpReward)} />}
        {currentView === AppView.GACHA && <GachaGame gold={profile.gold} onPull={(i, c) => addRewards(0, 0)} />}
        {currentView === AppView.FOCUS && <FocusMode onFinish={() => addRewards(200, 500)} />}
        {currentView === AppView.LUCKY_TREE && <LuckyTreeComponent tree={profile.luckyTree} onHarvest={() => {}} />}
        {currentView === AppView.FUND && <StudentFund stats={fundStats} onDonate={() => {}} userGold={profile.gold} />}
        {currentView === AppView.LEADERBOARD && <Leaderboard />}
        {currentView === AppView.CERTIFICATES && <Certificates certificates={profile.certificates} />}
        {currentView === AppView.AVATAR_STUDIO && <AvatarCustomizer profile={profile} onUpdate={updateProfile} />}
        {currentView === AppView.SHOP && (
          <Shop 
            gold={profile.gold} 
            trainingPoints={profile.trainingPoints}
            onBuy={handlePurchase} 
            onRedeemPoints={(item) => {
              setProfile(prev => ({
                ...prev,
                trainingPoints: prev.trainingPoints - item.price,
                inventory: [...prev.inventory, item]
              }));
            }}
          />
        )}
        {currentView === AppView.MINI_GAME && <MiniGame onWin={addRewards} />}
        {currentView === AppView.TIMELINE && <Timeline />}
        {currentView === AppView.TEAMS && (
          <StudyTeams 
            teams={studyTeams} 
            onAddTeam={handleAddTeam} 
            onUpdateTeam={handleUpdateTeam} 
          />
        )}
        {currentView === AppView.EXCITING_EVENTS && (
          <ExcitingEvents 
            events={excitingEvents} 
            onParticipate={handleParticipateEvent} 
            trainingPoints={profile.trainingPoints}
          />
        )}
        {currentView === AppView.TOURNAMENT && (
          <DisciplineTournament 
            onJoin={() => {}} 
            onWin={handleTournamentWin}
            userGold={profile.gold}
          />
        )}
        
        <AIAssistant tasks={tasks} events={[]} onAddTask={(t, p) => {}} />

        {showLevelUpModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center level-up-overlay p-4 animate-in fade-in duration-700">
            <div className="relative text-center space-y-8 animate-in zoom-in-50 duration-500">
              <div className="golden-toad-glow inline-block">
                <i className="fas fa-frog text-[120px] text-amber-400"></i>
              </div>
              
              <div className="space-y-2">
                <h1 className="text-7xl font-black italic uppercase text-white tracking-tighter text-glow-gold">
                  LEVEL <span className="text-orange-500">UP!</span>
                </h1>
                <p className="text-2xl font-black text-amber-500 uppercase tracking-[0.5em] animate-pulse">
                  {profile.rank}
                </p>
              </div>

              <div className="glass-card p-10 rounded-[40px] border-amber-500/30 shadow-[0_0_50px_rgba(251,191,36,0.2)]">
                <p className="text-zinc-300 text-lg font-bold mb-6 italic">Chúc mừng Cóc Đà Nẵng đã thăng lên cấp độ {showLevelUpModal}!</p>
                <div className="flex justify-center gap-8">
                  <div className="text-center">
                    <i className="fas fa-coins text-amber-500 text-2xl mb-2"></i>
                    <p className="text-white font-black">+1,000 GOLD</p>
                  </div>
                  <div className="text-center">
                    <i className="fas fa-bolt text-orange-500 text-2xl mb-2"></i>
                    <p className="text-white font-black">+500 XP</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowLevelUpModal(null)}
                className="px-16 py-6 bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 text-white rounded-full font-black text-sm uppercase tracking-[0.4em] shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:scale-110 transition-all flame-glow"
              >
                TIẾP TỤC CHINH PHỤC
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
