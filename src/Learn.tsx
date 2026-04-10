import React from 'react';
import { useAuth } from './AuthContext';
import { motion } from 'motion/react';
import { Lock, Play, CheckCircle2, Clock, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const blocks = [
  { 
    id: 'block1', 
    title: 'Bank Call & OTP Safety', 
    icon: '🏦', 
    description: 'Learn why you should never share OTP or PIN with anyone, even if they claim to be from your bank.',
    time: '15-20 min',
    points: 100
  },
  { 
    id: 'block2', 
    title: 'UPI & Payment Scams', 
    icon: '💳', 
    description: 'Learn to identify fake payment requests, QR code scams, and screenshot frauds.',
    time: '15-20 min',
    points: 100
  },
  { 
    id: 'block3', 
    title: 'Fake Police & Digital Arrest', 
    icon: '👮', 
    description: 'Learn how scammers impersonate police/CBI to scare you into giving money.',
    time: '20-25 min',
    points: 150
  },
  { 
    id: 'block4', 
    title: 'Fake KYC & Aadhaar Cloning', 
    icon: '🆔', 
    description: 'Learn to spot fake government websites and protect your Aadhaar from cloning.',
    time: '15-20 min',
    points: 100
  },
  { 
    id: 'block5', 
    title: 'Investment & Lottery Frauds', 
    icon: '💰', 
    description: 'Learn to identify fake investment schemes and lottery scams targeting your savings.',
    time: '15-20 min',
    points: 100
  },
];

export default function Learn() {
  const { profile } = useAuth();

  if (!profile) return null;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-black text-slate-900 mb-2">Choose a Block to Learn</h1>
        <p className="text-slate-600 text-lg">Complete all 5 blocks to become a Digital Safety Guardian</p>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {blocks.map((block) => {
          const status = (profile.progress as any)[block.id];
          const isLocked = status === 'locked';
          const isCompleted = status === 'completed';

          return (
            <motion.div
              key={block.id}
              whileHover={!isLocked ? { scale: 1.01 } : {}}
              className={cn(
                "bg-white p-6 rounded-3xl border-2 transition-all flex flex-col md:flex-row items-start md:items-center gap-6",
                isLocked ? "border-slate-100 opacity-75" : "border-slate-200 hover:border-blue-300 shadow-sm"
              )}
            >
              <div className={cn(
                "w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shrink-0",
                isLocked ? "bg-slate-100 grayscale" : "bg-blue-50"
              )}>
                {block.icon}
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className={cn(
                    "text-xl font-bold",
                    isLocked ? "text-slate-400" : "text-slate-900"
                  )}>{block.title}</h3>
                  {isCompleted && <CheckCircle2 className="text-green-500" size={20} />}
                </div>
                <p className={cn(
                  "text-base leading-relaxed",
                  isLocked ? "text-slate-400" : "text-slate-600"
                )}>{block.description}</p>
                
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-1.5 text-slate-400 text-sm font-medium">
                    <Clock size={16} />
                    {block.time}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 text-sm font-medium">
                    <Trophy size={16} />
                    {block.points} pts
                  </div>
                </div>
              </div>

              <div className="w-full md:w-auto">
                {isLocked ? (
                  <div className="flex items-center gap-2 text-slate-400 font-bold px-6 py-3">
                    <Lock size={20} />
                    Locked
                  </div>
                ) : (
                  <Link
                    to={`/learn/${block.id}`}
                    className={cn(
                      "flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg transition-all w-full md:w-auto",
                      isCompleted 
                        ? "bg-slate-100 text-slate-600 hover:bg-slate-200" 
                        : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100"
                    )}
                  >
                    <Play size={20} fill="currentColor" />
                    {isCompleted ? 'Practice Again' : 'Start'}
                  </Link>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
