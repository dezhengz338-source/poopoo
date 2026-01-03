
import React, { useState, useEffect } from 'react';
import { generatePoopMonster } from '../services/geminiService';
import { PoopMonster } from '../types';
import { Sparkles, Timer, Share2, ShieldAlert, EyeOff, Table, AlertTriangle } from 'lucide-react';

interface Props {
  isGlobalTimerActive: boolean;
  globalTimerSeconds: number;
  currentSessionSalary: number;
  onStartTimer: () => void;
  onStopTimer: () => void;
  onSessionComplete: (seconds: number, salary: number, emoji: string) => void;
  onNewMonster: (monster: PoopMonster) => void;
  onShare: (title: string, text: string) => void;
  hourlyRate: number;
}

const PupuMonsterMascot = ({ state, salary }: { state: 'idle' | 'working' | 'happy', salary?: number }) => {
  const isEcstatic = (salary || 0) > 20;
  return (
    <div className={`relative transition-all duration-700 transform ${state === 'working' ? 'scale-90' : 'scale-100 animate-float'}`}>
      <div className={`w-44 h-44 rounded-[45%_55%_70%_30%/45%_45%_60%_55%] transition-colors duration-1000 ${
        state === 'idle' ? 'bg-[#ffeddb]' : state === 'working' ? (isEcstatic ? 'bg-orange-100' : 'bg-[#ffdbf0]') : 'bg-[#e3f9e5]'
      } border-4 border-white shadow-xl flex items-center justify-center relative`}>
        <div className="absolute top-14 flex gap-8">
           <div className={`w-3 h-3 bg-slate-700 rounded-full transition-all ${state === 'idle' ? 'h-0.5 mt-2' : (isEcstatic ? 'scale-150' : '')}`}></div>
           <div className={`w-3 h-3 bg-slate-700 rounded-full transition-all ${state === 'idle' ? 'h-0.5 mt-2' : (isEcstatic ? 'scale-150' : '')}`}></div>
        </div>
        <div className={`absolute top-22 w-6 h-3 border-b-2 border-slate-700 rounded-full transition-all ${
          state === 'happy' || isEcstatic ? 'h-6 w-6 border-2 rounded-full bg-red-400/20' : ''
        }`}></div>
        {isEcstatic && state === 'working' && (
          <div className="absolute -top-4 -left-2 text-red-500 font-black animate-bounce text-xs bg-white px-2 py-1 rounded-full shadow-sm">发财了!</div>
        )}
      </div>
    </div>
  );
};

const BossModeOverlay = () => (
  <div className="fixed inset-0 z-[200] bg-white p-4 font-mono overflow-auto animate-[fadeIn_0.1s]">
    <div className="flex items-center gap-2 mb-4 text-slate-400 border-b pb-2">
      <Table size={14} /> <span className="text-[10px] uppercase font-bold tracking-widest">Q3_Revenue_Analysis_Final_v2.xlsx</span>
    </div>
    <table className="w-full text-[9px] border-collapse">
      <thead>
        <tr className="bg-slate-100">
          <th className="border p-1 text-left">Dept_ID</th>
          <th className="border p-1 text-left">Target_KPI</th>
          <th className="border p-1 text-left">Actual_ROI</th>
          <th className="border p-1 text-left">Growth_%</th>
        </tr>
      </thead>
      <tbody>
        {[...Array(20)].map((_, i) => (
          <tr key={i}>
            <td className="border p-1 text-blue-600 font-bold">DEPT_00{i}</td>
            <td className="border p-1 text-slate-500">{(Math.random()*100).toFixed(2)}M</td>
            <td className="border p-1 text-green-600">{(Math.random()*110).toFixed(2)}M</td>
            <td className="border p-1 text-red-500">{(Math.random()*15).toFixed(1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
    <div className="mt-4 p-2 bg-slate-50 text-[8px] text-slate-400 leading-tight">
      CONFIDENTIAL: This report contains sensitive company data. Distribution prohibited.
    </div>
  </div>
);

const HomeTab: React.FC<Props> = ({ 
  isGlobalTimerActive, 
  globalTimerSeconds, 
  currentSessionSalary,
  onStartTimer,
  onStopTimer,
  onSessionComplete, 
  onNewMonster, 
  onShare,
  hourlyRate
}) => {
  const [settlement, setSettlement] = useState<null | { monster: any; salary: number; seconds: number }>(null);
  const [loading, setLoading] = useState(false);
  const [isBossMode, setIsBossMode] = useState(false);
  const [showSOSConfirm, setShowSOSConfirm] = useState(false);

  const handleStart = () => {
    onStartTimer();
    setSettlement(null);
  };

  const handleStop = async () => {
    setLoading(true);
    const finalSalary = currentSessionSalary;
    const finalSeconds = globalTimerSeconds;
    
    try {
      const monsterData = await generatePoopMonster(Math.max(1, Math.floor(finalSeconds / 60)));
      const monster: PoopMonster = {
        ...monsterData,
        id: Date.now().toString(),
        timestamp: Date.now()
      };
      onNewMonster(monster);
      onSessionComplete(finalSeconds, finalSalary, monster.emoji);
      setSettlement({ monster, salary: finalSalary, seconds: finalSeconds });
      onStopTimer();
    } catch (e) { 
      onStopTimer();
    } finally {
      setLoading(false);
    }
  };

  const handleSOS = () => {
    setShowSOSConfirm(true);
  };

  const triggerSOS = () => {
    onShare('【紧急呼救】', '急！我在厕所没纸了！位置：[当前建筑附近]，有哪位好心坑友能江湖救急？在线等，挺急的！💩');
    setShowSOSConfirm(false);
    alert('呼救已通过噗噗卫星网络扩散！坚持住！');
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 relative">
      {isBossMode && <BossModeOverlay />}
      
      {/* 浮动 Boss Mode 开关 */}
      {isGlobalTimerActive && (
        <button 
          onClick={() => setIsBossMode(!isBossMode)}
          className={`fixed right-6 top-32 z-[300] w-12 h-12 rounded-full shadow-2xl flex items-center justify-center transition-all active:scale-90 ${isBossMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-400 border border-slate-100'}`}
        >
          {isBossMode ? <EyeOff size={20} /> : <Table size={20} />}
        </button>
      )}

      {!isGlobalTimerActive && !settlement && !loading && (
        <div className="flex flex-col items-center w-full animate-[fadeIn_0.5s]">
          <PupuMonsterMascot state="idle" />
          <div className="mt-12 mb-16 text-center">
            <h2 className="text-2xl font-black text-slate-800 mb-2 italic">带薪蹲坑 · 薪资翻倍</h2>
            <p className="text-xs text-slate-400 font-bold tracking-[0.2em] uppercase">秒薪: ¥{(hourlyRate / 3600).toFixed(4)}</p>
          </div>
          <button 
            onClick={handleStart}
            className="w-48 h-48 bg-white rounded-full flex flex-col items-center justify-center card-shadow border-[6px] border-[#52c41a]/5 hover:scale-105 active:scale-95 transition-all group"
          >
            <div className="w-24 h-24 bg-[#52c41a] rounded-[30px] flex items-center justify-center shadow-lg shadow-green-200 group-hover:rotate-12 transition-transform">
               <span className="text-white text-4xl font-black italic">POOP</span>
            </div>
            <p className="mt-3 text-[#52c41a] font-black text-[10px] uppercase tracking-[0.3em] ml-1">启动战斗</p>
          </button>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center gap-6">
          <div className="w-20 h-20 border-8 border-t-[#52c41a] border-slate-100 rounded-full animate-spin"></div>
          <p className="text-[10px] text-slate-400 font-black tracking-widest animate-pulse">噗噗卫星正在结算战利品...</p>
        </div>
      )}

      {isGlobalTimerActive && !loading && (
        <div className="w-full flex flex-col items-center gap-10 animate-[fadeIn_0.4s]">
          <div className="w-full bg-white p-10 rounded-[45px] card-shadow border border-slate-50 text-center relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12 group-hover:rotate-45 transition-transform">
                <Timer size={120} />
             </div>
             <div className="flex justify-center gap-2 text-[#52c41a] mb-6">
                <Timer size={20} className="animate-spin" />
                <span className="text-[11px] font-black uppercase tracking-[0.2em]">薪资疯狂跳动中</span>
             </div>
             <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-3xl text-slate-300 font-black italic">¥</span>
                <span className="text-7xl font-black text-slate-800 tracking-tighter tabular-nums drop-shadow-sm">
                  {currentSessionSalary.toFixed(2)}
                </span>
             </div>
             <div className="font-mono text-xl font-black text-slate-200 tracking-[0.3em]">
               {Math.floor(globalTimerSeconds / 60).toString().padStart(2, '0')}:{(globalTimerSeconds % 60).toString().padStart(2, '0')}
             </div>
          </div>
          
          <PupuMonsterMascot state="working" salary={currentSessionSalary} />

          <div className="w-full flex flex-col gap-4">
            <button 
              onClick={handleStop}
              className="w-full py-6 bg-slate-800 text-white font-black rounded-3xl shadow-2xl transition-all uppercase tracking-[0.3em] text-lg active:scale-95 border-b-4 border-slate-900"
            >
              结束战斗
            </button>
            <button 
              onClick={handleSOS}
              className="w-full py-4 bg-red-50 text-red-500 font-black rounded-3xl border border-red-100 flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <AlertTriangle size={18} />
              <span className="text-xs uppercase tracking-widest">紧急呼救: 没纸了!</span>
            </button>
          </div>
        </div>
      )}

      {settlement && !loading && (
        <div className="w-full bg-white rounded-[45px] p-8 card-shadow border border-slate-50 text-center animate-[slideUp_0.4s_ease-out]">
          <div className="flex justify-center mb-6"><PupuMonsterMascot state="happy" /></div>
          <h3 className="text-2xl font-black mb-1 text-slate-800">战斗报告</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-8">战果已同步至区块链（噗噗链）</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
             <div className="bg-green-50 p-6 rounded-[32px] border border-green-100 shadow-inner">
               <p className="text-[9px] text-green-600 mb-1 font-black uppercase tracking-wider">净赚收益</p>
               <p className="text-2xl font-black text-slate-800 tracking-tighter">¥{settlement.salary.toFixed(2)}</p>
             </div>
             <div className="bg-orange-50 p-6 rounded-[32px] border border-orange-100 shadow-inner">
               <p className="text-[9px] text-orange-600 mb-1 font-black uppercase tracking-wider">捕获怪兽</p>
               <p className="text-2xl font-black text-slate-800">{settlement.monster.emoji}</p>
             </div>
          </div>

          <div className="flex flex-col gap-3">
            <button 
              onClick={() => setSettlement(null)}
              className="w-full py-5 bg-[#52c41a] text-white font-black rounded-[28px] shadow-lg shadow-green-100 transition-all uppercase tracking-widest active:scale-95"
            >
              收下战利品
            </button>
            <button 
              onClick={() => onShare('噗噗战果', `我在刚才的带薪打卡中赚到了 ¥${settlement.salary.toFixed(2)}！`)}
              className="w-full py-4 bg-white text-slate-400 font-black rounded-[28px] border border-slate-100 flex items-center justify-center gap-2 active:scale-95"
            >
              <Share2 size={16} />
              <span className="text-[10px] uppercase tracking-widest">分享此成就</span>
            </button>
          </div>
        </div>
      )}

      {/* SOS 确认弹窗 */}
      {showSOSConfirm && (
        <div className="fixed inset-0 z-[400] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-8">
           <div className="bg-white rounded-[40px] p-8 w-full animate-[scaleIn_0.3s]">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-500 mx-auto mb-6">
                 <AlertTriangle size={32} />
              </div>
              <h3 className="text-xl font-black text-slate-800 text-center mb-2">确认发起呼救？</h3>
              <p className="text-xs text-slate-400 font-bold text-center leading-relaxed mb-8">
                 我们将向周围 500 米内的坑友发送“没纸了”广播。这是一个严肃的社交请求，请确保你真的需要帮助。
              </p>
              <div className="flex flex-col gap-3">
                 <button onClick={triggerSOS} className="w-full py-4 bg-red-500 text-white font-black rounded-2xl shadow-xl shadow-red-100 active:scale-95">确定，救救我!</button>
                 <button onClick={() => setShowSOSConfirm(false)} className="w-full py-4 bg-slate-100 text-slate-500 font-black rounded-2xl active:scale-95">取消，我还能坚持</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default HomeTab;
