
import React, { useState } from 'react';
import { MessageCircle, Phone, ArrowLeft, ShieldCheck } from 'lucide-react';

interface Props {
  onLoginSuccess: (method: 'wechat' | 'phone') => void;
}

const LoginOverlay: React.FC<Props> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<'options' | 'phone'>('options');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [agree, setAgree] = useState(false);

  const handleAction = (type: 'wechat' | 'phone') => {
    if (!agree) {
      alert('请先阅读并同意用户协议和隐私政策');
      return;
    }
    if (type === 'wechat') {
      onLoginSuccess('wechat');
    } else {
      setStep('phone');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-warm flex flex-col items-center p-8 animate-[fadeIn_0.3s]">
      {/* 品牌标识 */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 mt-12">
        <div className="w-24 h-24 bg-[#52c41a] rounded-[30px] flex items-center justify-center shadow-xl shadow-green-100 rotate-3">
          <span className="text-white text-5xl font-black italic">P</span>
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter">噗噗 Poopoo</h1>
          <p className="text-slate-400 font-bold text-xs mt-2 uppercase tracking-[0.2em]">带薪打卡，不仅是习惯</p>
        </div>
      </div>

      {step === 'options' ? (
        <div className="w-full space-y-4 mb-12">
          <button 
            onClick={() => handleAction('wechat')}
            className="w-full py-4 bg-[#52c41a] text-white font-bold rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-green-100 active:scale-95 transition-all"
          >
            <MessageCircle size={20} fill="white" />
            微信一键登录
          </button>
          <button 
            onClick={() => handleAction('phone')}
            className="w-full py-4 bg-white text-slate-700 font-bold rounded-2xl flex items-center justify-center gap-3 border border-slate-100 card-shadow active:scale-95 transition-all"
          >
            <Phone size={18} />
            手机号登录
          </button>
        </div>
      ) : (
        <div className="w-full space-y-6 mb-12 animate-[scaleIn_0.3s]">
          <button onClick={() => setStep('options')} className="text-slate-400 flex items-center gap-1 text-sm font-bold">
            <ArrowLeft size={16} /> 返回
          </button>
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-3">
              <span className="text-slate-400 font-bold border-r pr-3">+86</span>
              <input 
                type="tel" 
                placeholder="请输入手机号" 
                className="bg-transparent outline-none flex-1 font-bold text-slate-700"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
              <input type="text" placeholder="验证码" className="bg-transparent outline-none flex-1 font-bold text-slate-700" />
              <button className="text-[#52c41a] font-bold text-xs uppercase">获取验证码</button>
            </div>
          </div>
          <button 
            onClick={() => onLoginSuccess('phone')}
            className="w-full py-4 bg-slate-800 text-white font-bold rounded-2xl shadow-xl active:scale-95 transition-all"
          >
            立即登录
          </button>
        </div>
      )}

      {/* 底部协议 */}
      <div className="flex items-start gap-2 max-w-[280px] mb-8">
        <button onClick={() => setAgree(!agree)} className={`mt-1 flex-shrink-0 w-4 h-4 rounded border transition-colors ${agree ? 'bg-[#52c41a] border-[#52c41a]' : 'border-slate-300'}`}>
          {agree && <ShieldCheck size={14} className="text-white mx-auto" />}
        </button>
        <p className="text-[10px] text-slate-400 leading-relaxed">
          我已阅读并同意 <span className="text-[#52c41a]">《用户协议》</span>、<span className="text-[#52c41a]">《隐私政策》</span> 及 <span className="text-[#52c41a]">《噗噗打卡守则》</span>
        </p>
      </div>
    </div>
  );
};

export default LoginOverlay;
