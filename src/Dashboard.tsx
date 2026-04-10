import React from 'react';
import { useAuth } from './AuthContext';
import { motion } from 'motion/react';
import { ShieldAlert, Trophy, Star, ChevronRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Dashboard() {
  const { profile } = useAuth();

  if (!profile) return null;

  const completedCount = Object.values(profile.progress).filter(s => s === 'completed').length;

  return (
    <div className="space-y-8">
      {/* Warning of the Day */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-50 border-2 border-red-100 rounded-3xl p-6 flex items-start gap-4"
      >
        <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 flex-shrink-0">
          <ShieldAlert size={24} />
        </div>
        <div>
          <h3 className="text-red-900 font-bold text-lg mb-1">Warning of the Day 🚨</h3>
          <p className="text-red-700 leading-relaxed">
            Beware of "Digital Arrest" scams. Real police will never ask you to stay on a video call or transfer money to "verify" your identity.
          </p>
          <Link to="/help" className="text-red-600 font-bold text-sm mt-2 inline-block hover:underline">
            Learn how to stay safe →
          </Link>
        </div>
      </motion.div>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
              <Trophy size={20} />
            </div>
            <span className="text-slate-500 font-medium">Total Points</span>
          </div>
          <div className="text-4xl font-black text-slate-900">{profile.totalPoints}</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <Star size={20} />
            </div>
            <span className="text-slate-500 font-medium">Badges Earned</span>
          </div>
          <div className="text-4xl font-black text-slate-900">{profile.badges.length}/5</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
              <Play size={20} />
            </div>
            <span className="text-slate-500 font-medium">Progress</span>
          </div>
          <div className="text-4xl font-black text-slate-900">{completedCount}/5</div>
        </div>
      </div>

      {/* Learning Journey */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Your Learning Journey</h2>
        
        <div className="space-y-6 relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-slate-100 -z-0" />

          {[
            { id: 'block1', title: 'Bank Call & OTP Safety', icon: '🏦', status: profile.progress.block1 },
            { id: 'block2', title: 'UPI & Payment Scams', icon: '💳', status: profile.progress.block2 },
            { id: 'block3', title: 'Fake Police & Digital Arrest', icon: '👮', status: profile.progress.block3 },
            { id: 'block4', title: 'Fake KYC & Aadhaar Cloning', icon: '🆔', status: profile.progress.block4 },
            { id: 'block5', title: 'Investment & Lottery Frauds', icon: '💰', status: profile.progress.block5 },
          ].map((block, index) => (
            <div key={block.id} className="flex items-center gap-6 relative z-10">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm",
                block.status === 'completed' ? "bg-green-500 text-white" : 
                block.status === 'in-progress' ? "bg-blue-600 text-white ring-4 ring-blue-100" : "bg-slate-200 text-slate-400"
              )}>
                {block.status === 'completed' ? '✓' : block.icon}
              </div>
              <div className="flex-1">
                <h4 className={cn(
                  "font-bold text-lg",
                  block.status === 'locked' ? "text-slate-400" : "text-slate-900"
                )}>{block.title}</h4>
                <p className="text-slate-500 text-sm">
                  {block.status === 'completed' ? 'Completed' : block.status === 'in-progress' ? 'Up Next' : 'Locked'}
                </p>
              </div>
              {block.status !== 'locked' && (
                <Link to={block.id === 'block1' ? "/learn/block1" : "/learn"} className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
                  <ChevronRight className="text-slate-400" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
