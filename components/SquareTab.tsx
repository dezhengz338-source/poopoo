
import React, { useState, useEffect } from 'react';
import { 
  Radio, TrendingUp, Ghost, MessageSquare, Heart, 
  Share2, Send, Flame, X, Smile, MapPin, ChevronRight, User as UserIcon
} from 'lucide-react';
import { generateBroadcast } from '../services/geminiService';

interface Comment {
  id: string;
  author: string;
  content: string;
  time: string;
  isMe?: boolean;
}

interface Post {
  id: string;
  author: string;
  content: string;
  likes: number;
  comments: Comment[];
  time: string;
  location?: string;
  hasLiked?: boolean;
}

const MOCK_LEADERBOARD = [
  { rank: 1, name: '噗噗之王_阿强', score: '125 分钟', trend: 'up', title: '深蹲战神' },
  { rank: 2, name: '隔壁老王', score: '98 分钟', trend: 'down', title: '带薪刺客' },
  { rank: 3, name: '摸鱼小能手', score: '85 分钟', trend: 'up', title: '薪水小偷' },
];

const INITIAL_POSTS: Post[] = [
  { 
    id: '1', 
    author: '匿名网友', 
    content: '腾讯大厦 5 楼的 Wi-Fi 真的比我的肠胃还慢。有人知道哪层信号好吗？💩', 
    likes: 42, 
    comments: [
      { id: 'c1', author: '深蹲小王子', content: '去 6 楼东侧，那边信号满格，还能偷听隔壁开会。', time: '1分钟前' },
      { id: 'c2', author: '保洁阿姨', content: '5楼那个坑位门锁还没修好，大家小心。', time: '刚才' }
    ], 
    time: '2分钟前',
    location: '腾讯大厦'
  },
  { 
    id: '2', 
    author: '噗噗幻影', 
    content: '隔壁坑位的大哥居然在放电音？一边抖腿一边输出，节奏感拉满了。🕺', 
    likes: 128, 
    comments: [], 
    time: '15分钟前',
    location: '字节跳动总部'
  },
];

const SquareTab: React.FC = () => {
  const [broadcast, setBroadcast] = useState<string>("正在同步噗噗卫星网络...");
  const [activeSubTab, setActiveSubTab] = useState<'feed' | 'rank'>('feed');
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  
  // 弹窗状态
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [detailPost, setDetailPost] = useState<Post | null>(null);
  
  // 输入状态
  const [newPostContent, setNewPostContent] = useState('');
  const [newCommentText, setNewCommentText] = useState('');

  useEffect(() => {
    const fetchBroadcast = async () => {
      try {
        const text = await generateBroadcast();
        setBroadcast(text);
      } catch (e) {
        setBroadcast("恭喜！一位不愿透露姓名的用户在百度大厦完成了一次史诗级蹲坑！");
      }
    };
    fetchBroadcast();
    const interval = setInterval(fetchBroadcast, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    const newPost: Post = {
      id: Date.now().toString(),
      author: '神秘用户_' + Math.floor(Math.random() * 1000),
      content: newPostContent,
      likes: 0,
      comments: [],
      time: '刚刚',
      location: '某个坑位'
    };
    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setIsPostModalOpen(false);
  };

  const handleLike = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation();
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return { 
          ...p, 
          likes: p.hasLiked ? p.likes - 1 : p.likes + 1,
          hasLiked: !p.hasLiked 
        };
      }
      return p;
    }));
  };

  const handleAddComment = (postId: string) => {
    if (!newCommentText.trim()) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      author: '我',
      content: newCommentText,
      time: '刚刚',
      isMe: true
    };
    
    const updatedPosts = posts.map(p => {
      if (p.id === postId) {
        return { ...p, comments: [...p.comments, newComment] };
      }
      return p;
    });
    
    setPosts(updatedPosts);
    // 如果详情页开着，同步详情页数据
    if (detailPost?.id === postId) {
      setDetailPost({ ...detailPost, comments: [...detailPost.comments, newComment] });
    }
    setNewCommentText('');
  };

  return (
    <div className="h-full bg-warm flex flex-col relative font-sans">
      {/* 实时滚动广播条 */}
      <div className="bg-[#52c41a] py-2.5 flex items-center gap-3 overflow-hidden shadow-sm z-20">
        <Radio size={14} className="text-white animate-pulse flex-shrink-0 ml-4" />
        <div className="overflow-hidden whitespace-nowrap w-full">
           <p className="text-[11px] font-black italic tracking-wider text-white animate-[danmaku_25s_linear_infinite]">
             {broadcast}
           </p>
        </div>
      </div>

      <div className="p-4 flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* 顶部切换开关 */}
        <div className="flex gap-2 mb-6 bg-slate-100/80 p-1.5 rounded-[24px]">
           <button 
             onClick={() => setActiveSubTab('feed')}
             className={`flex-1 py-3 rounded-[20px] text-xs font-black transition-all tracking-widest ${activeSubTab === 'feed' ? 'bg-white text-slate-800 shadow-sm scale-[1.02]' : 'text-slate-400'}`}
           >
             匿名树洞
           </button>
           <button 
             onClick={() => setActiveSubTab('rank')}
             className={`flex-1 py-3 rounded-[20px] text-xs font-black transition-all tracking-widest ${activeSubTab === 'rank' ? 'bg-white text-slate-800 shadow-sm scale-[1.02]' : 'text-slate-400'}`}
           >
             摸鱼排行
           </button>
        </div>

        {activeSubTab === 'feed' ? (
          <div className="space-y-4">
             {/* 发布入口 */}
             <div 
               onClick={() => setIsPostModalOpen(true)}
               className="bg-white rounded-[32px] p-5 border border-slate-100 card-shadow mb-6 flex items-center justify-between group cursor-pointer active:scale-95 transition-all"
             >
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300">
                    <Ghost size={24} />
                 </div>
                 <p className="text-sm text-slate-400 font-bold">此刻有什么带薪感悟？</p>
               </div>
               <div className="w-10 h-10 bg-[#52c41a]/10 rounded-full flex items-center justify-center text-[#52c41a] group-hover:rotate-12 transition-transform">
                 <Send size={18} />
               </div>
             </div>

             {/* 帖子列表 */}
             {posts.map(post => (
               <div 
                 key={post.id} 
                 onClick={() => setDetailPost(post)}
                 className="bg-white rounded-[35px] p-6 border border-slate-50 card-shadow animate-[fadeIn_0.3s] mb-4 cursor-pointer hover:border-slate-200 transition-colors"
               >
                 <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-3">
                     <div className="w-11 h-11 bg-orange-50 rounded-2xl flex items-center justify-center border border-orange-100 shadow-sm">
                       <span className="text-xl">💩</span>
                     </div>
                     <div>
                        <span className="text-[13px] font-black text-slate-800 block">{post.author}</span>
                        {post.location && (
                          <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold mt-0.5">
                            <MapPin size={10} /> {post.location}
                          </div>
                        )}
                     </div>
                   </div>
                   <span className="text-[10px] text-slate-300 font-bold">{post.time}</span>
                 </div>
                 
                 <p className="text-[15px] leading-relaxed mb-6 text-slate-700 font-medium line-clamp-3">
                   {post.content}
                 </p>
                 
                 <div className="flex items-center gap-6 pt-5 border-t border-slate-50">
                    <button 
                      onClick={(e) => handleLike(e, post.id)}
                      className={`flex items-center gap-2 transition-colors group ${post.hasLiked ? 'text-red-500' : 'text-slate-300 hover:text-red-500'}`}
                    >
                      <Heart size={20} fill={post.hasLiked ? "currentColor" : "none"} className="group-active:scale-125 transition-transform" />
                      <span className="text-xs font-black">{post.likes}</span>
                    </button>
                    <div className="flex items-center gap-2 text-slate-300">
                      <MessageSquare size={20} />
                      <span className="text-xs font-black">{post.comments.length}</span>
                    </div>
                    <div className="ml-auto w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-[#52c41a]">
                       <ChevronRight size={18} />
                    </div>
                 </div>
               </div>
             ))}
          </div>
        ) : (
          /* 排行榜保持原样 */
          <div className="space-y-4 animate-[fadeIn_0.3s]">
             <div className="bg-gradient-to-br from-[#52c41a] to-green-600 p-8 rounded-[40px] shadow-lg shadow-green-100 mb-6 flex justify-between items-center relative overflow-hidden">
               <div className="relative z-10 text-white">
                 <h3 className="text-2xl font-black mb-1 italic tracking-tighter uppercase">深蹲之王</h3>
                 <p className="text-[11px] text-white/70 font-bold tracking-[0.2em] uppercase">薪水刺客 · 实时数据</p>
               </div>
               <TrendingUp size={100} className="text-white/10 absolute -right-4 -bottom-4" />
               <div className="relative z-10 w-22 h-22 bg-white/20 backdrop-blur-md rounded-[35px] flex items-center justify-center text-5xl shadow-2xl rotate-12 border border-white/30">
                 👑
               </div>
             </div>

             <div className="space-y-3">
               {MOCK_LEADERBOARD.map((item, idx) => (
                 <div key={idx} className="bg-white rounded-[32px] p-6 flex items-center justify-between border border-slate-50 card-shadow hover:scale-[1.02] transition-all cursor-pointer">
                    <div className="flex items-center gap-5">
                       <span className={`text-2xl font-black w-8 text-center ${idx === 0 ? 'text-orange-500' : idx === 1 ? 'text-slate-400' : 'text-orange-300'}`}>{item.rank}</span>
                       <div className="w-14 h-14 bg-slate-50 rounded-[22px] flex items-center justify-center text-2xl shadow-inner">
                         💩
                       </div>
                       <div>
                         <span className="font-black text-[15px] text-slate-800 tracking-tight">{item.name}</span>
                         <p className="text-[10px] font-black text-[#52c41a] uppercase mt-0.5">{item.title}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-[16px] font-black text-slate-800">{item.score}</p>
                       <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-1">续航时间</p>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        )}
      </div>

      {/* 帖子详情弹窗 (真正能看评论的地方) */}
      {detailPost && (
        <div className="fixed inset-0 z-[110] flex flex-col bg-white animate-[slideUp_0.3s_ease-out]">
          <header className="p-6 flex justify-between items-center border-b border-slate-50">
            <button onClick={() => setDetailPost(null)} className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-full text-slate-400">
              <X size={24} />
            </button>
            <h2 className="text-lg font-black text-slate-800 tracking-widest">感悟详情</h2>
            <div className="w-10"></div>
          </header>

          <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
             {/* 帖子主体 */}
             <div className="mb-8">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-2xl">💩</div>
                   <div>
                      <p className="text-[15px] font-black text-slate-800">{detailPost.author}</p>
                      <p className="text-[11px] text-slate-400 font-bold">{detailPost.time} · {detailPost.location}</p>
                   </div>
                </div>
                <p className="text-lg font-medium text-slate-700 leading-relaxed mb-6 whitespace-pre-wrap">
                   {detailPost.content}
                </p>
                <div className="flex items-center gap-4 text-slate-400">
                   <button onClick={(e) => handleLike(e, detailPost.id)} className={`flex items-center gap-1.5 px-4 py-2 rounded-full border transition-all ${detailPost.hasLiked ? 'border-red-100 bg-red-50 text-red-500' : 'border-slate-100'}`}>
                      <Heart size={18} fill={detailPost.hasLiked ? "currentColor" : "none"} />
                      <span className="text-xs font-black">{detailPost.likes} 赞</span>
                   </button>
                   <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-100">
                      <Share2 size={18} />
                      <span className="text-xs font-black">转发</span>
                   </button>
                </div>
             </div>

             {/* 评论流 */}
             <div className="space-y-6 pb-20">
                <div className="flex items-center justify-between px-1">
                   <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">全部评论 ({detailPost.comments.length})</h3>
                </div>

                {detailPost.comments.length === 0 ? (
                  <div className="py-12 text-center">
                     <MessageSquare size={40} className="mx-auto text-slate-100 mb-4" />
                     <p className="text-slate-300 text-sm font-bold">暂时空无一人，快来占领高地</p>
                  </div>
                ) : (
                  detailPost.comments.map(c => (
                    <div key={c.id} className="flex gap-4 group">
                       <div className="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center text-sm flex-shrink-0 font-bold text-slate-400">
                          {c.isMe ? '我' : <UserIcon size={16} />}
                       </div>
                       <div className="flex-1 bg-slate-50/70 p-4 rounded-[24px] rounded-tl-none border border-slate-100 transition-colors group-hover:bg-white">
                          <div className="flex justify-between items-center mb-1.5">
                             <span className="text-[12px] font-black text-slate-700">{c.author}</span>
                             <span className="text-[9px] text-slate-300 font-bold">{c.time}</span>
                          </div>
                          <p className="text-[14px] text-slate-600 font-medium leading-relaxed">{c.content}</p>
                       </div>
                    </div>
                  ))
                )}
             </div>
          </div>

          {/* 底部吸底输入框 */}
          <div className="p-4 border-t border-slate-100 bg-white/80 backdrop-blur-md">
             <div className="flex gap-3 items-center bg-slate-100/50 p-3 rounded-[24px] border border-slate-100 focus-within:bg-white focus-within:border-[#52c41a] transition-all">
                <Smile size={20} className="text-slate-400 ml-2" />
                <input 
                  type="text" 
                  placeholder="写下你的神回复..." 
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddComment(detailPost.id)}
                  className="bg-transparent flex-1 text-sm outline-none font-medium text-slate-700"
                />
                <button 
                  onClick={() => handleAddComment(detailPost.id)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${newCommentText.trim() ? 'bg-[#52c41a] text-white' : 'bg-slate-200 text-slate-400'}`}
                >
                  <Send size={18} />
                </button>
             </div>
          </div>
        </div>
      )}

      {/* 发帖 Modal */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-[120] flex flex-col bg-white animate-[slideUp_0.3s_ease-out]">
          <header className="p-6 flex justify-between items-center border-b border-slate-50">
            <button onClick={() => setIsPostModalOpen(false)} className="w-10 h-10 flex items-center justify-center text-slate-400">
              <X size={24} />
            </button>
            <h2 className="text-lg font-black text-slate-800 uppercase tracking-widest">记录带薪时刻</h2>
            <button 
              onClick={handleCreatePost}
              disabled={!newPostContent.trim()}
              className={`px-8 py-2.5 rounded-full font-black text-sm transition-all shadow-md ${newPostContent.trim() ? 'bg-[#52c41a] text-white shadow-green-100' : 'bg-slate-100 text-slate-300 shadow-none'}`}
            >
              发布
            </button>
          </header>
          
          <div className="flex-1 p-8">
             <div className="flex gap-4 mb-8">
                <div className="w-14 h-14 bg-slate-100 rounded-3xl flex items-center justify-center text-2xl shadow-inner">😎</div>
                <div className="flex-1">
                   <p className="text-[15px] font-black text-slate-800 mb-1">正在摸鱼的你</p>
                   <p className="text-[11px] text-[#52c41a] font-black flex items-center gap-1">
                      <MapPin size={12} /> 自动同步位置中...
                   </p>
                </div>
             </div>
             <textarea 
               placeholder="是在思考宇宙起源，还是在单纯玩手机？分享给远方的坑友吧..."
               className="w-full h-80 bg-transparent text-[19px] font-medium text-slate-800 outline-none resize-none placeholder:text-slate-200 leading-relaxed"
               value={newPostContent}
               onChange={(e) => setNewPostContent(e.target.value)}
               autoFocus
             />
          </div>

          <footer className="p-6 border-t border-slate-50 flex gap-4 bg-slate-50/30">
             <button className="flex items-center gap-2 text-slate-400 font-black text-[11px] uppercase tracking-widest bg-white px-5 py-3 rounded-2xl shadow-sm">
                <Smile size={18} /> 表情包
             </button>
             <button className="flex items-center gap-2 text-slate-400 font-black text-[11px] uppercase tracking-widest bg-white px-5 py-3 rounded-2xl shadow-sm">
                <MapPin size={18} /> 标注地点
             </button>
          </footer>
        </div>
      )}
    </div>
  );
};

export default SquareTab;
