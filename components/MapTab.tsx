
import React, { useState } from 'react';
import { 
  MapPin, LocateFixed, Search, ExternalLink, Loader2, 
  Car, ShieldAlert, Users, Waves, Navigation2
} from 'lucide-react';
import { getAreaAnalysis } from '../services/geminiService';
import { location, ui } from '../services/platform';

const MapTab: React.FC = () => {
  const [userPos, setUserPos] = useState<{ lat: number, lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [areaIntel, setAreaIntel] = useState<{ text: string, links: any[] } | null>(null);
  const [crowdCount, setCrowdCount] = useState(0);

  const defaultPos = { lat: 31.2304, lng: 121.4737 }; // 上海
  const currentPos = userPos || defaultPos;

  const handleLocate = async () => {
    setIsLocating(true);
    try {
      const pos = await location.getCurrent();
      setUserPos(pos);
      handleAnalyze(pos.lat, pos.lng);
    } catch (e) {
      ui.showToast("定位授权失败");
    } finally {
      setIsLocating(false);
    }
  };

  const handleAnalyze = async (lat: number, lng: number) => {
    setIsAnalyzing(true);
    setCrowdCount(Math.floor(Math.random() * 50) + 5);
    try {
      const intel = await getAreaAnalysis(lat, lng);
      setAreaIntel(intel);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#0f172a] relative overflow-hidden font-sans">
      {/* 视觉升级：由 Iframe 模式改为“战术雷达”背景，为小程序 native Map 预留 */}
      <div className="relative h-[55%] w-full bg-slate-900 overflow-hidden">
        {/* 雷达扫描效果 */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
           <div className="w-[600px] h-[600px] border border-green-500/30 rounded-full animate-ping"></div>
           <div className="absolute w-[400px] h-[400px] border border-green-500/20 rounded-full"></div>
           <div className="absolute w-[200px] h-[200px] border border-green-500/40 rounded-full"></div>
           <div className="absolute w-[1px] h-[300px] bg-gradient-to-t from-green-500/50 to-transparent origin-bottom animate-[spin_4s_linear_infinite]"></div>
        </div>

        {/* 虚拟地图展示区 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
           <Navigation2 size={48} className="text-[#52c41a] mb-4 animate-bounce" />
           <p className="text-white/40 text-[10px] uppercase font-black tracking-[0.3em]">
             LBS 实时扫描模式已激活
           </p>
           <p className="text-white font-mono mt-2 text-sm">
             {currentPos.lat.toFixed(4)} N , {currentPos.lng.toFixed(4)} E
           </p>
        </div>

        <div className="absolute top-4 left-4 flex flex-col gap-2 z-50">
          <div className="bg-[#52c41a] text-white px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border border-green-400/50">
            <Car size={14} /> 实时路况: 极度拥堵
          </div>
        </div>

        <div className="absolute right-4 bottom-12 flex flex-col gap-3 z-50">
          <button onClick={handleLocate} className="w-14 h-14 bg-white rounded-3xl shadow-2xl flex items-center justify-center text-[#52c41a] active:scale-90 transition-all border border-slate-100">
            {isLocating ? <Loader2 size={24} className="animate-spin" /> : <LocateFixed size={24} />}
          </button>
          <button onClick={() => handleAnalyze(currentPos.lat, currentPos.lng)} className="w-14 h-14 bg-[#52c41a] rounded-3xl shadow-2xl flex items-center justify-center text-white active:scale-90 transition-all">
            {isAnalyzing ? <Loader2 size={24} className="animate-spin" /> : <Search size={24} />}
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white border-t border-slate-200 rounded-t-[45px] -mt-10 p-8 z-[60] shadow-2xl overflow-y-auto no-scrollbar relative">
        <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-8"></div>

        <div className="space-y-8 animate-[fadeIn_0.4s]">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-2xl font-black text-slate-800 italic uppercase tracking-tighter">领域动态分析</h2>
            <div className={`flex items-center gap-1 text-[10px] font-black px-3 py-1.5 rounded-full border ${crowdCount > 30 ? 'bg-red-50 text-red-500 border-red-100' : 'bg-green-50 text-[#52c41a] border-green-100'}`}>
              <Users size={12} />
              当前活跃: {crowdCount}
            </div>
          </div>

          {isAnalyzing ? (
            <div className="space-y-4 py-4">
              <div className="h-32 bg-slate-50 rounded-[35px] animate-pulse"></div>
              <div className="h-16 bg-slate-50 rounded-[25px] w-2/3 animate-pulse"></div>
            </div>
          ) : areaIntel ? (
            <div className="space-y-6">
              <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] rotate-12 group-hover:rotate-0 transition-transform">
                  <ShieldAlert size={80} />
                </div>
                <p className="text-[10px] text-[#52c41a] font-black mb-4 uppercase tracking-[0.2em]">战略分析结论</p>
                <p className="text-[15px] font-bold text-slate-700 leading-relaxed italic">
                  “{areaIntel.text}”
                </p>
              </div>

              {areaIntel.links.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-[11px] font-black text-slate-300 uppercase tracking-widest px-2">侦测据点详情</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {areaIntel.links.map((link, idx) => (
                      <a key={idx} href={link.uri} target="_blank" rel="noopener noreferrer" className="bg-white p-5 rounded-[28px] border border-slate-100 flex items-center justify-between group hover:border-[#52c41a] hover:bg-green-50/50 transition-all shadow-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white shadow-sm border border-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-[#52c41a] transition-all">
                            <MapPin size={18} />
                          </div>
                          <span className="font-black text-sm text-slate-800 truncate max-w-[180px]">{link.title}</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-[#52c41a] group-hover:text-white transition-all">
                          <ExternalLink size={14} />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-slate-50 rounded-[40px] p-16 text-center border-2 border-dashed border-slate-100">
              <Waves size={48} className="mx-auto mb-6 text-slate-200 animate-pulse" />
              <p className="text-slate-400 font-black text-xs uppercase tracking-[0.2em] leading-loose">
                点击下方雷达按钮<br/>同步全球 LBS 数据
              </p>
            </div>
          )}
          
          <button 
            onClick={() => handleAnalyze(currentPos.lat, currentPos.lng)}
            className="w-full py-6 bg-[#52c41a] text-white rounded-[32px] font-black uppercase tracking-[0.3em] text-sm shadow-xl shadow-green-100 flex items-center justify-center gap-3 active:scale-95 transition-all border-b-4 border-green-600"
          >
            <Waves size={20} className="animate-pulse" />
            启动区域侦测
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapTab;
