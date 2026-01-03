
import React, { useState, useEffect, useRef } from 'react';
import { AppTab, PoopMonster, UserStats, HistoryRecord } from './types';
import HomeTab from './components/HomeTab';
import MapTab from './components/MapTab';
import SquareTab from './components/SquareTab';
import ProfileTab from './components/ProfileTab';
import LoginOverlay from './components/LoginOverlay';
import { storage } from './services/platform';
import { Coffee, Map as MapIcon, User, MessageSquare } from 'lucide-react';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => storage.get('poopoo-logged') === 'true');
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  
  const [isTimerActive, setIsTimerActive] = useState(() => storage.get('poopoo-timer-active') === 'true');
  const [startTime, setStartTime] = useState<number | null>(() => {
    const saved = storage.get('poopoo-timer-start');
    return saved ? parseInt(saved, 10) : null;
  });
  const [timerSeconds, setTimerSeconds] = useState(0);
  const timerDisplayRef = useRef<number | null>(null);

  const [stats, setStats] = useState<UserStats>(() => {
    const saved = storage.get('poopoo-stats');
    return saved ? JSON.parse(saved) : {
      totalSalary: 0,
      totalTimeSeconds: 0,
      history: [],
      hourlyRate: 60,
      monthlySalary: 10000
    };
  });
  const [monsters, setMonsters] = useState<PoopMonster[]>([]);

  const updateTimerDisplay = () => {
    if (startTime) {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      setTimerSeconds(elapsed);
    }
  };

  useEffect(() => {
    if (isTimerActive && startTime) {
      updateTimerDisplay();
      timerDisplayRef.current = window.setInterval(updateTimerDisplay, 1000) as unknown as number;
    } else {
      if (timerDisplayRef.current) clearInterval(timerDisplayRef.current);
      setTimerSeconds(0);
    }
    return () => { if (timerDisplayRef.current) clearInterval(timerDisplayRef.current); };
  }, [isTimerActive, startTime]);

  useEffect(() => {
    storage.set('poopoo-stats', JSON.stringify(stats));
  }, [stats]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    storage.set('poopoo-logged', 'true');
  };

  const startGlobalTimer = () => {
    const now = Date.now();
    setStartTime(now);
    setIsTimerActive(true);
    storage.set('poopoo-timer-start', now.toString());
    storage.set('poopoo-timer-active', 'true');
  };

  const stopGlobalTimer = () => {
    setIsTimerActive(false);
    setStartTime(null);
    setTimerSeconds(0);
    storage.remove('poopoo-timer-start');
    storage.remove('poopoo-timer-active');
  };

  const updateStats = (seconds: number, salary: number, emoji: string) => {
    const newRecord: HistoryRecord = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      durationSeconds: seconds,
      salary: salary,
      monsterEmoji: emoji
    };
    
    setStats(prev => ({
      ...prev,
      totalTimeSeconds: prev.totalTimeSeconds + seconds,
      totalSalary: prev.totalSalary + salary,
      history: [newRecord, ...prev.history].slice(0, 50)
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return (
          <HomeTab 
            isGlobalTimerActive={isTimerActive}
            globalTimerSeconds={timerSeconds}
            currentSessionSalary={parseFloat(((stats.hourlyRate / 3600) * timerSeconds).toFixed(2))}
            onStartTimer={startGlobalTimer}
            onStopTimer={stopGlobalTimer}
            onSessionComplete={updateStats} 
            onNewMonster={(m) => setMonsters(prev => [m, ...prev])} 
            onShare={() => {}} 
            hourlyRate={stats.hourlyRate}
          />
        );
      case AppTab.MAP: return <MapTab />;
      case AppTab.RANK: return <SquareTab />;
      case AppTab.PROFILE: return <ProfileTab stats={stats} monsters={monsters} onUpdateRate={(h, m) => setStats(s => ({...s, hourlyRate: h, monthlySalary: m}))} />;
      default: return null;
    }
  };

  if (!isLoggedIn) return <LoginOverlay onLoginSuccess={handleLoginSuccess} />;

  return (
    <div className="flex flex-col h-screen bg-warm text-slate-800 max-w-md mx-auto relative overflow-hidden">
      <header className="px-6 py-5 flex justify-between items-center bg-white/50 backdrop-blur-md z-50 border-b border-slate-100/50 pt-safe">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#52c41a] rounded-xl flex items-center justify-center shadow-lg shadow-green-200">
             <span className="text-white font-black italic">P</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">噗噗 Poopoo</h1>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">累计收益</p>
          <p className="text-lg font-bold text-orange-500">
            ¥ {(stats.totalSalary + (isTimerActive ? parseFloat(((stats.hourlyRate / 3600) * timerSeconds).toFixed(2)) : 0)).toFixed(2)}
          </p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar relative">
        {renderContent()}
      </main>

      <nav className="flex justify-around items-center h-20 bg-white border-t border-slate-100 px-4 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        {[
          { tab: AppTab.HOME, icon: Coffee, label: '计时' },
          { tab: AppTab.MAP, icon: MapIcon, label: '领地' },
          { tab: AppTab.RANK, icon: MessageSquare, label: '广场' },
          { tab: AppTab.PROFILE, icon: User, label: '我的' }
        ].map(({ tab, icon: Icon, label }) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 flex flex-col items-center gap-1 transition-all ${activeTab === tab ? 'text-[#52c41a]' : 'text-slate-300'}`}
          >
            <div className="relative">
              <Icon size={22} fill={activeTab === tab ? "currentColor" : "none"} strokeWidth={2.5} />
              {tab === AppTab.HOME && isTimerActive && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full animate-pulse border border-white"></span>
              )}
            </div>
            <span className="text-[10px] font-bold">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
