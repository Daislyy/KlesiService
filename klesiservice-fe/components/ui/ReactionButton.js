'use client';

import { useState, useEffect, useRef } from 'react';
import { ThumbsUp, Heart, Laugh } from 'lucide-react';
import reactService from '@/services/reactService';

const reactions = [
  { type: 'like', label: 'Like', emoji: '👍' },
  { type: 'love', label: 'Love', emoji: '❤️' },
  { type: 'haha', label: 'Haha', emoji: '😆' },
  { type: 'wow', label: 'Wow', emoji: '😮' },
  { type: 'sad', label: 'Sad', emoji: '😢' },
  { type: 'angry', label: 'Angry', emoji: '😡' },
];

export default function ReactionButton({ postId }) {
  const [showMenu, setShowMenu] = useState(false);
  const [counts, setCounts] = useState({ like: 0, love: 0, haha: 0, wow: 0, sad: 0, angry: 0 });
  const [userReaction, setUserReaction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const menuRef = useRef(null);
  const timeoutRef = useRef(null);

  const fetchReactionData = async () => {
    try {
      const res = await reactService.getReactions(postId);
      setCounts(res.data.counts);
      setUserReaction(res.data.userReaction);
    } catch (err) {
      console.error('Failed to fetch reaction data:', err);
    }
  };

  useEffect(() => {
    fetchReactionData();
  }, [postId]);

  const totalReactions = Object.values(counts).reduce((a, b) => a + b, 0);
  
  // Get top 3 reaction types that have counts > 0
  const topReactions = reactions
    .filter(r => counts[r.type] > 0)
    .sort((a, b) => counts[b.type] - counts[a.type])
    .slice(0, 3);

  const handleReact = async (type, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    if (isLoading) return;
    setIsLoading(true);
    setShowMenu(false);

    try {
      const res = await reactService.reactToPost(postId, type);
      setCounts(res.data.counts);
      setUserReaction(res.data.action === 'removed' ? null : res.data.reaction);
    } catch (err) {
      console.error('Failed to react:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const currentReaction = reactions.find(r => r.type === userReaction);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setShowMenu(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setShowMenu(false);
    }, 500);
  };

  return (
    <div className="relative inline-block" onMouseLeave={handleMouseLeave}>
      {/* Reaction Menu */}
      {showMenu && (
        <div 
          ref={menuRef}
          onMouseEnter={handleMouseEnter}
          className="absolute bottom-full left-0 mb-2 bg-white rounded-full shadow-2xl border border-slate-100 p-1.5 flex items-center gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-200 z-[100]"
        >
          {reactions.map((r) => (
            <button
              key={r.type}
              onClick={(e) => handleReact(r.type, e)}
              className="group relative"
              title={r.label}
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-50 hover:scale-125 transition-all duration-200 text-2xl">
                {r.emoji}
              </div>
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                {r.label}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Main Interaction Area */}
      <div className="flex items-center gap-3">
        <button
          onMouseEnter={handleMouseEnter}
          onClick={(e) => handleReact(userReaction || 'like', e)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
            userReaction 
              ? 'bg-blue-50 text-blue-600' 
              : 'hover:bg-slate-50 text-slate-500'
          }`}
        >
          {currentReaction ? (
            <span className="text-xl -ml-1">{currentReaction.emoji}</span>
          ) : (
            <ThumbsUp className="w-5 h-5" />
          )}
          <span className={`text-sm font-bold ${userReaction ? 'text-blue-600' : 'text-slate-600'}`}>
            {userReaction ? currentReaction.label : 'Suka'}
          </span>
        </button>

        {totalReactions > 0 && (
          <div className="flex items-center -space-x-2">
            {topReactions.map((r, idx) => (
              <div 
                key={r.type} 
                className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm border border-slate-100 relative"
                style={{ zIndex: 3 - idx }}
              >
                <span className="text-sm">{r.emoji}</span>
              </div>
            ))}
            <span className="ml-3 text-xs font-bold text-slate-500">
              {totalReactions}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
