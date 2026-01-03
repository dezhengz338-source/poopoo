
import React, { useState } from 'react';
import { HistoryRecord, FriendRank } from '../types';
import { Trophy, Clock, Calendar, Share2, Coins, ArrowRight, TrendingUp } from 'lucide-react';

const MOCK_FRIENDS: FriendRank[] = [
  { id: '1', name: '噗噗之王_阿强', earnedToday: 125.50, isOnline: true, avatar: '🦊' },
  { id: '2', name: '隔壁老王', earnedToday: 98.20, isOnline: false, avatar: '🐻' },
  { id: '3', name: '摸鱼小能手', earnedToday: 85.00, isOnline: true, avatar: '🐰' },
];

interface Props {
  history: HistoryRecord[];
  onShare: () => void;
}

const RankTab: React.FC<Props> = ({ history, onShare }) => {
  const [view, setView] = useState<'rank' | 'history'>('rank');

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const isYesterday = d.toDateString() === yesterday.toDateString();

    const timeStr = `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
    
    if (isToday) return `今天 ${timeStr}`;
    if (isYesterday) return `昨天 ${timeStr}`;
    return `${d.getMonth() + 1}月${d.getDate()}日 ${timeStr}`;
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins > 0) return `${mins}分${secs}秒`;
    return `${secs}秒`;
  };

  return (
    <div className="p-6 h-full flex flex-col gap-6 bg-warm overflow-y-auto no-scrollbar pb-24 font-sans">
      {/* 选项卡切换 */}
      <div className="flex p-1.5 bg-slate-100/80 rounded-[24px] backdrop-blur-sm sticky top-0 z-10 border border-white/50">
         <button 
           onClick={() => setView('rank')}
           className={`flex-1 py-3 rounded-[20px] text-xs font-black transition-all tracking-widest uppercase ${view === 'rank' ? 'bg-white text-slate-800 shadow-sm scale-[1.02]' : 'text-slate-400'}`}
         >
           好友排行
         </button>
         <button 
           onClick={() => setView('history')}
           className={`flex-1 py-3 rounded-[20px] text-xs font-black transition-all tracking-widest uppercase ${view === 'history' ? 'bg-white text-slate-800 shadow-sm scale-[1.02]' : 'text-slate-400'}`}
         >
           打卡记录
         </button>
      </div>

      {view === 'rank' ? (
        <div className="flex-1 space-y-4 animate-[fadeIn_0.3s]">
          {/* 排行榜头部装饰 */}
          <div className="bg-gradient-to-br from-orange-400 to-red-500 p-8 rounded-[40px] shadow-lg shadow-orange-100 mb-6 flex justify-between items-center relative overflow-hidden">
             <div className="relative z-10 text-white">
                <h3 className="text-2xl font-black mb-1 italic tracking-tighter">巅峰对决</h3>
                <p className="text-[10px] text-white/70 font-bold tracking-[0.2em] uppercase">今日带薪收益排行</p>
             </div>
             <Trophy size={80} className="text-white/10 absolute -right-4 -bottom-4" />
             <div className="relative z-10 w-20 h-20 bg-white/20 backdrop-blur-md rounded-[30px] flex items-center justify-center text-4xl shadow-2xl rotate-12 border border-white/30">
                🥇
             </div>
          </div>
          
          <div className="space-y-3">
            {MOCK_FRIENDS.map((f, idx) => (
              <div key={f.id} className="bg-white p-5 rounded-[32px] card-shadow border border-slate-50 flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner ${idx === 0 ? 'bg-orange-50 border border-orange-100' : 'bg-slate-50 border border-slate-100'}`}>
                     {f.avatar}
                  </div>
                  <div>
                     <p className="font-black text-slate-800 flex items-center gap-2">
                       {f.name}
                       {idx === 0 && <TrendingUp size={14} className="text-orange-500" />}
                     </p>
                     <p className="text-[9px] font-black uppercase tracking-widest mt-1 flex items-center gap-1.5">
                       <span className={`w-2 h-2 rounded-full ${f.isOnline ? 'bg-[#52c41a] animate-pulse' : 'bg-slate-300'}`}></span>
                       {f.isOnline ? '正在带薪中' : '战斗结束'}
                     </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-baseline justify-end gap-1">
                    <span className="text-[10px] font-black text-orange-400 italic">¥</span>
                    <p className="text-xl font-black text-slate-800 tracking-tighter">{f.earnedToday.toFixed(2)}</p>
                  </div>
                  <p className="text-[8px] text-slate-300 font-black uppercase tracking-widest mt-0.5">今日战绩</p>
                </div>
              </div>
            ))}
          </div>
          
          <button 
            onClick={onShare}
            className="w-full bg-green-50/50 p-6 rounded-[35px] border border-dashed border-[#52c41a]/30 flex items-center gap-5 mt-8 group active:scale-95 transition-all"
          >
             <div className="w-12 h-12 bg-[#52c41a] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-100 group-hover:rotate-12 transition-transform">
                <Share2 size={20} />
             </div>
             <div className="text-left flex-1">
               <p className="text-sm font-black text-[#52c41a] italic uppercase tracking-wider">邀请好友共同摸鱼</p>
               <p className="text-[10px] text-slate-400 font-bold mt-1">独乐乐不如众乐乐，分享赚钱秘籍</p>
             </div>
             <ArrowRight size={16} className="text-[#52c41a]" />
          </button>
        </div>
      ) : (
        <div className="flex-1 space-y-4 animate-[fadeIn_0.3s]">
           <div className="flex justify-between items-center px-1 mb-2">
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
                    <Calendar size={16} />
                 </div>
                 <h2 className="text-sm font-black text-slate-800 uppercase tracking-[0.15em]">史诗战志</h2>
              </div>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">共 {history.length} 次行动</span>
          </div>

          {history.length === 0 ? (
            <div className="bg-white/50 border-2 border-dashed border-slate-200 rounded-[40px] py-24 text-center">
               <div className="text-5xl mb-6 opacity-30">📜</div>
               <p className="text-slate-400 font-black text-sm uppercase tracking-[0.2em] leading-loose">
                 历史是勇敢者创造的<br/>去开启你的第一次蹲坑吧
               </p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map(record => (
                <div key={record.id} className="bg-white p-6 rounded-[35px] card-shadow border border-slate-50 flex items-center justify-between hover:border-blue-100 transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-slate-50 rounded-[24px] flex items-center justify-center text-3xl border border-slate-100 shadow-inner group-hover:scale-110 transition-transform">
                      {record.monsterEmoji}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-[#52c41a] uppercase tracking-widest mb-1">{formatDate(record.timestamp)}</p>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                           <Clock size={10} />
                        </div>
                        <span className="text-sm font-black text-slate-800 tracking-tight">{formatDuration(record.durationSeconds)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end text-[#52c41a]">
                      <div className="w-6 h-6 bg-green-50 rounded-lg flex items-center justify-center">
                         <Coins size={12} />
                      </div>
                      <p className="font-black text-2xl tracking-tighter">+{record.salary.toFixed(2)}</p>
                    </div>
                    <p className="text-[9px] text-slate-300 font-black uppercase tracking-widest mt-1">行动收益</p>
                  </div>
                </div>
              ))}
              <div className="py-8 text-center">
                 <p className="text-[10px] text-slate-200 font-black uppercase tracking-[0.3em]">—— 仅展示最近 50 条战报 ——</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RankTab;
