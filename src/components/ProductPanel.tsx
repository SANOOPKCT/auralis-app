"use client";

import { useState } from 'react';
import Link from 'next/link';
import { FadeUp } from '@/components/animations/FadeUp';

export default function ProductPanel() {
  const [activeTab, setActiveTab] = useState<'studio' | 'agents' | 'api'>('studio');
  const [isPlaying, setIsPlaying] = useState(false);

  const tags = {
    studio: ['Text to Speech', 'Music', 'Sound Effects', 'Voice Cloning'],
    agents: ['Conversational AI', 'Low Latency', 'Tool Calling', 'Omnichannel'],
    api: ['Endpoints', 'Webhooks', 'SDKs', 'Real-time Streaming']
  };

  return (
    <FadeUp delay={0.2} className="max-w-[1440px] mx-auto px-10 mb-[180px]">
      <div className="bg-panel-auralis rounded-xl p-8 flex flex-col relative overflow-hidden border border-auralis min-h-[600px] justify-between shadow-level-2">
        {/* Top Tabs */}
        <div className="flex justify-between items-center z-10 relative">
          <div className="flex bg-surface-container-low p-1 rounded-full border border-outline-variant shadow-sm relative">
            <button 
              onClick={() => setActiveTab('studio')}
              className={`px-4 py-2 rounded-full font-button text-button transition-all z-10 ${activeTab === 'studio' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary'}`}
            >
              Auralis Studio
            </button>
            <button 
              onClick={() => setActiveTab('agents')}
              className={`px-4 py-2 rounded-full font-button text-button transition-all z-10 ${activeTab === 'agents' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary'}`}
            >
              Auralis Agents
            </button>
            <button 
              onClick={() => setActiveTab('api')}
              className={`px-4 py-2 rounded-full font-button text-button transition-all z-10 ${activeTab === 'api' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary'}`}
            >
              Auralis API
            </button>
          </div>
          <div className="bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full transition-colors duration-500 ${isPlaying ? 'bg-emerald-500 animate-pulse' : 'bg-primary'}`}></span>
            <span className="font-caption text-caption text-on-surface">
              {activeTab === 'studio' && 'AI Voice Generator'}
              {activeTab === 'agents' && 'Conversational AI System'}
              {activeTab === 'api' && 'Enterprise Voice Infrastructure'}
            </span>
          </div>
        </div>
        
        {/* Center Orbs (Simulated with gradients) */}
        <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-1000 ${isPlaying ? 'opacity-100' : 'opacity-60'}`}>
          <div className={`w-[300px] h-[300px] rounded-full blur-3xl absolute -ml-40 transition-colors duration-1000 ${activeTab === 'studio' ? 'bg-gradient-to-tr from-rose-400 to-orange-300' : activeTab === 'agents' ? 'bg-gradient-to-tr from-cyan-400 to-blue-300' : 'bg-gradient-to-tr from-purple-400 to-fuchsia-300'}`}></div>
          <div className={`w-[400px] h-[400px] rounded-full blur-3xl absolute transition-colors duration-1000 ${activeTab === 'studio' ? 'bg-gradient-to-tr from-indigo-300 to-purple-400' : activeTab === 'agents' ? 'bg-gradient-to-tr from-blue-400 to-indigo-300' : 'bg-gradient-to-tr from-fuchsia-300 to-pink-400'}`}></div>
          <div className={`w-[250px] h-[250px] rounded-full blur-3xl absolute ml-40 mt-20 transition-colors duration-1000 ${activeTab === 'studio' ? 'bg-gradient-to-tr from-emerald-300 to-teal-200' : activeTab === 'agents' ? 'bg-gradient-to-tr from-indigo-300 to-cyan-200' : 'bg-gradient-to-tr from-pink-300 to-rose-200'}`}></div>
        </div>
        
        {/* Play Button Center */}
        <div className="z-10 self-center my-auto flex flex-col items-center gap-4">
          <div className="relative">
            {isPlaying && (
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping"></div>
            )}
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`w-20 h-20 bg-surface rounded-full flex items-center justify-center shadow-level-2 border border-outline-variant transition-all group ${isPlaying ? 'scale-105 shadow-level-3' : 'hover:scale-105'}`}
            >
              <span className={`material-symbols-outlined text-4xl transition-colors duration-300 ${isPlaying ? 'text-primary' : 'text-primary group-hover:text-emerald-600'}`}>
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="flex justify-between items-center z-10 bg-surface/80 backdrop-blur-2xl p-4 rounded-xl border border-outline-variant">
          <div className="flex gap-6 overflow-x-auto no-scrollbar">
            <span className="font-caption text-caption text-primary">
              {activeTab === 'studio' ? 'AI Voice Generator' : activeTab === 'agents' ? 'Conversational Logic' : 'API Endpoints'}
            </span>
            {tags[activeTab].map((tag, i) => (
              <span key={i} className="font-caption text-caption text-on-surface-variant animate-in fade-in slide-in-from-bottom-2 duration-300" style={{ animationDelay: `${i * 100}ms` }}>
                {tag}
              </span>
            ))}
          </div>
          <Link href="#" className="bg-primary text-on-primary px-6 py-2 rounded-full font-button text-button whitespace-nowrap">
            Sign up
          </Link>
        </div>
      </div>
    </FadeUp>
  );
}
