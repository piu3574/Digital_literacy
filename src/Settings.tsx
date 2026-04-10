import React from 'react';
import { useAuth } from './AuthContext';
import { motion } from 'motion/react';
import { Globe, Type, Volume2, Shield, LogOut } from 'lucide-react';
import { auth, signOut } from './lib/firebase';
import { useNavigate } from 'react-router-dom';

export default function SettingsPage() {
  const { profile, setLanguage } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  if (!profile) return null;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-black text-slate-900 mb-2">Settings</h1>
        <p className="text-slate-600 text-lg">Personalize your learning experience</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Language */}
        <section className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-blue-600">
            <Globe size={32} />
            <h3 className="text-2xl font-black">Language</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setLanguage('en')}
              className={`p-6 rounded-2xl border-2 font-bold text-xl transition-all ${
                profile.language === 'en' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`p-6 rounded-2xl border-2 font-bold text-xl transition-all ${
                profile.language === 'hi' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              हिंदी
            </button>
          </div>
        </section>

        {/* Accessibility */}
        <section className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-blue-600">
            <Type size={32} />
            <h3 className="text-2xl font-black">Display</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <span className="font-bold text-slate-700">Text Size</span>
              <div className="flex gap-2">
                {['A', 'A+', 'A++'].map(size => (
                  <button key={size} className="w-10 h-10 bg-white rounded-lg border border-slate-200 font-bold hover:border-blue-600 hover:text-blue-600 transition-all">
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <span className="font-bold text-slate-700">Voice-Over</span>
              <button className="w-12 h-6 bg-blue-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </button>
            </div>
          </div>
        </section>

        {/* Account */}
        <section className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6 md:col-span-2">
          <div className="flex items-center gap-3 text-blue-600">
            <Shield size={32} />
            <h3 className="text-2xl font-black">Account</h3>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-4xl font-black">
              {profile.name[0]}
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="text-2xl font-bold text-slate-900">{profile.name}</h4>
              <p className="text-slate-500">{profile.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-50 text-red-600 px-8 py-4 rounded-2xl font-bold hover:bg-red-100 transition-all"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
