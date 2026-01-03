
import React, { useState, useEffect } from 'react';
import { UserStats, PoopMonster } from '../types';
import { Clock, DollarSign, Package, Sparkles, Settings, Calculator, Wallet, Check, X, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface Props { 
  stats: UserStats; 
  monsters: PoopMonster[]; 
  onUpdateRate: (hourly: number, monthly?: number) => void;
}

const ProfileTab: React.FC<Props> = ({ stats, monsters, onUpdateRate }) => {
  const [isEditingSalary, setIsEditingSalary] = useState(false);
  const [tempSalary, setTempSalary] = useState(stats.monthlySalary?.toString() || '10000');
  const [liveHourly, setLiveHourly] = useState(0);

  useEffect(() => {
    const monthly = parseFloat(tempSalary);
    if (!isNaN(monthly) && monthly > 0) {
      // 核心计算逻辑：月薪 / (21.75个工作日 * 8小时)
      setLiveHourly(monthly / (21.75 * 8));
    } else {
      setLiveHourly(0);
    }
  }, [tempSalary]);

  const handleSalarySave = () => {
    const monthly = parseFloat(tempSalary);
    if (!isNaN(monthly) && monthly > 0) {
      const hourly = monthly / (21.75 * 8);
      onUpdateRate(hourly, monthly);
      setIsEditingSalary(false);
    }
  };

  // 根据月薪自动生成身价头衔
  const getRankTitle = (monthly: number) => {
    if (monthly >= 50000) return { title: '首席括约肌执行官 (CEO)', color: 'text-purple-600', bg: 'bg-purple-100' };
    if (monthly >= 30000) return { title: '带薪摸鱼合伙人', color: 'text-red-600', bg: 'bg-red-100' };
    if (monthly >= 15000) return { title: '资深带薪建筑师', color: 'text-orange-600', bg: 'bg-orange-100' };
    return { title: '初级蹲坑练习生', color: 'text-[#52c41a]', bg: 'bg-green-100' };
  };

  const rank = getRankTitle(stats.monthlySalary || 10000);

  return (
    <div className="p-6 h-full flex flex-col gap-6 bg-warm overflow-y-auto no-scrollbar pb-24">
      {/* 个人名片 - 重新设计避免遮挡 */}
      <div className="bg-white rounded-[35px] p-6 card-shadow border border-slate-50 relative group">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 bg-gradient-to-tr from-[#52c41a] to-green-400 rounded-[28px] flex items-center justify-center text-4xl shadow-lg shadow-green-100 border-2 border-white flex-shrink-0 animate-jelly">
            😎
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-black text-slate-800 tracking-tight truncate">噗噗大师_007</h2>
            <div className="flex flex-wrap items-center gap-2 mt-2">
               <span className={`text-[9px] ${rank.bg} ${rank.color} px-2 py-0.5 rounded-full font-black uppercase tracking-wider`}>
                 {rank.title}
               </span>
               <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                 <ShieldCheck size={10} className="text-[#52c41a]" />
                 已实名
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* 身价契约面板 */}
      <div className={`bg-white rounded-[35px] p-6 card-shadow border-2 transition-all duration-500 ${isEditingSalary ? 'border-[#52c41a]' : 'border-transparent'}`}>
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-50 rounded-xl flex items-center justify-center text-[#52c41a]">
               <Calculator size={16} />
            </div>
            <h3 className="text-xs font-black uppercase tracking-[0.1em] text-slate-800">带薪身价契约</h3>
          </div>
          {!isEditingSalary && (
            <button 
              onClick={() => setIsEditingSalary(true)}
              className="text-[10px] font-black text-[#52c41a] flex items-center gap-1 hover:underline"
            >
              修改契约 <ArrowRight size={10} />
            </button>
          )}
        </div>

        {isEditingSalary ? (
          <div className="space-y-5 animate-[fadeIn_0.3s]">
            <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 focus-within:border-[#52c41a]/50 transition-colors">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 block">请输入月薪，我们将计算每秒收益</label>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-black text-[#52c41a] italic">¥</span>
                <input 
                  type="number" 
                  value={tempSalary}
                  onChange={(e) => setTempSalary(e.target.value)}
                  className="bg-transparent outline-none flex-1 font-black text-slate-800 text-3xl tracking-tighter"
                  autoFocus
                />
              </div>
            </div>

            <div className="bg-[#52c41a]/5 p-4 rounded-2xl border border-[#52c41a]/10 flex items-center justify-between">
              <div>
                <p className="text-[9px] text-green-700 font-bold uppercase mb-0.5 flex items-center gap-1">
                  <Zap size={10} /> 实时秒薪换算
                </p>
                <p className="text-lg font-black text-[#52c41a]">¥{(liveHourly / 3600).toFixed(4)} <span className="text-[10px] font-bold opacity-60">/SEC</span></p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsEditingSalary(false)}
                  className="w-10 h-10 bg-white text-slate-400 rounded-xl flex items-center justify-center shadow-sm active:scale-90 transition-all border border-slate-100"
                >
                  <X size={18} />
                </button>
                <button 
                  onClick={handleSalarySave}
                  className="w-12 h-10 bg-[#52c41a] text-white rounded-xl flex items-center justify-center shadow-md shadow-green-200 active:scale-90 transition-all"
                >
                  <Check size={20} strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-[fadeIn_0.3s]">
            <div className="flex justify-between items-end mb-4">
              <div>
                <p className="text-[9px] text-slate-400 font-bold uppercase mb-1 tracking-widest">当前月收益设定</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-black text-slate-400">¥</span>
                  <p className="text-4xl font-black text-slate-800 tracking-tighter">{(stats.monthlySalary || 0).toLocaleString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-[#52c41a] uppercase bg-green-50 px-2 py-1 rounded-lg">
                  秒薪: ¥{(stats.hourlyRate / 3600).toFixed(4)}
                </p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#52c41a] rounded-full animate-pulse"></div>
              <p className="text-[9px] text-slate-400 font-bold">契约生效中：每一秒蹲坑都将转化为真实收益。</p>
            </div>
          </div>
        )}
      </div>

      {/* 核心资产统计 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-[30px] card-shadow border border-slate-50 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
            <DollarSign size={48} />
          </div>
          <div className="flex items-center gap-2 text-orange-400 mb-2 relative z-10">
            <Wallet size={16} />
            <span className="text-[9px] font-black uppercase tracking-widest">累计带薪收益</span>
          </div>
          <p className="text-2xl font-black text-slate-800 tracking-tight relative z-10">¥{stats.totalSalary.toFixed(2)}</p>
        </div>
        <div className="bg-white p-5 rounded-[30px] card-shadow border border-slate-50 overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
            <Clock size={48} />
          </div>
          <div className="flex items-center gap-2 text-blue-400 mb-2 relative z-10">
             <Clock size={16} />
             <span className="text-[9px] font-black uppercase tracking-widest">累计蹲坑时长</span>
          </div>
          <p className="text-2xl font-black text-slate-800 tracking-tight relative z-10">{Math.floor(stats.totalTimeSeconds / 60)} <span className="text-xs">min</span></p>
        </div>
      </div>

      {/* 噗噗兽图鉴 */}
      <div>
        <div className="flex justify-between items-center mb-4 px-2">
           <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">噗噗怪物图鉴 ({monsters.length})</h3>
           <button className="text-[9px] font-black text-[#52c41a] uppercase tracking-[0.2em] flex items-center gap-1">
             全部图鉴 <ArrowRight size={10} />
           </button>
        </div>
        
        {monsters.length === 0 ? (
          <div className="bg-white/50 border-2 border-dashed border-slate-200 rounded-[35px] p-10 text-center">
            <Package size={32} className="mx-auto mb-3 text-slate-200" />
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest leading-loose">
              打卡结束后系统将<br/>自动捕捉对应噗噗怪物
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {monsters.map(m => (
              <div key={m.id} className="bg-white rounded-[28px] p-5 card-shadow border border-slate-50 text-center hover:scale-[1.02] transition-all cursor-pointer group">
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{m.emoji}</div>
                <h4 className="font-black text-[10px] text-slate-800 uppercase truncate mb-1.5">{m.name}</h4>
                <div className={`px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-[0.1em] inline-block ${
                  m.rarity === 'Legendary' ? 'bg-orange-500 text-white' : 
                  m.rarity === 'Epic' ? 'bg-purple-100 text-purple-600' :
                  m.rarity === 'Rare' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                }`}>
                  {m.rarity}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 成就墙 */}
      <div className="bg-slate-800 rounded-[35px] p-6 text-white shadow-xl mb-4 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-xl"></div>
         <div className="flex items-center gap-2 mb-4 relative z-10">
            <Sparkles size={16} className="text-yellow-400" />
            <h3 className="text-xs font-black uppercase tracking-widest">已解锁荣誉</h3>
         </div>
         <div className="flex gap-4 relative z-10">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center grayscale opacity-30" title="腿麻王者">🦵</div>
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center grayscale opacity-30" title="闪电战专家">⚡</div>
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center grayscale opacity-30" title="摸鱼大师">🎣</div>
            <div className="w-10 h-10 bg-[#52c41a]/20 border border-[#52c41a]/40 rounded-full flex items-center justify-center" title="初出茅庐">🌱</div>
         </div>
      </div>
    </div>
  );
};

export default ProfileTab;
