import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Activity, Zap, ShieldAlert } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-cyan font-mono selection:bg-magenta selection:text-bg relative overflow-hidden">
      {/* Visual Effects */}
      <div className="scanline" />
      <div className="static-noise" />
      <div className="crt-overlay" />

      {/* Header / System Status */}
      <header className="relative z-10 border-b-4 border-cyan p-4 flex justify-between items-center bg-bg">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-cyan text-bg flex items-center justify-center pixel-border animate-pulse">
            <Terminal size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-pixel text-magenta leading-none glitch-hover cursor-default">
              SYSTEM_VOID
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-cyan/60">
              CORE_OS // V.0.9.9_BETA
            </p>
          </div>
        </div>

        <div className="hidden md:flex gap-8 text-[10px] uppercase font-pixel">
          <div className="flex items-center gap-2 text-magenta">
            <Activity size={14} />
            <span>CPU_LOAD: 88%</span>
          </div>
          <div className="flex items-center gap-2 text-cyan">
            <Zap size={14} />
            <span>PWR_GRID: STABLE</span>
          </div>
          <div className="flex items-center gap-2 text-yellow-400">
            <ShieldAlert size={14} />
            <span>SEC_LEVEL: CRITICAL</span>
          </div>
        </div>
      </header>

      {/* Main Interface */}
      <main className="relative z-10 container mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: System Logs */}
        <div className="lg:col-span-3 space-y-6">
          <div className="pixel-border p-4 bg-bg/80 backdrop-blur-sm">
            <h3 className="font-pixel text-[10px] text-magenta mb-4 border-b-2 border-magenta pb-2">
              &gt; SYSTEM_LOGS
            </h3>
            <div className="space-y-2 text-[10px] text-cyan/40">
              <p>[09:58:42] INITIALIZING_NEURAL_LINK...</p>
              <p>[09:58:43] SYNCING_AUDIO_DRIVERS...</p>
              <p>[09:58:45] LOADING_SNAKE_PROTOCOL...</p>
              <p className="text-magenta/60">[09:58:46] WARNING: BUFFER_OVERFLOW_DETECTED</p>
              <p className="text-cyan">[09:58:47] SYSTEM_READY_FOR_INPUT</p>
            </div>
          </div>

          <div className="pixel-border p-4 bg-bg/80 backdrop-blur-sm">
            <h3 className="font-pixel text-[10px] text-cyan mb-4 border-b-2 border-cyan pb-2">
              &gt; USER_AUTH
            </h3>
            <div className="flex flex-col gap-2">
              <div className="h-2 w-full bg-cyan/10">
                <div className="h-full bg-magenta w-[65%] animate-pulse" />
              </div>
              <p className="text-[10px] text-right text-magenta/60">ENCRYPTION: 65%</p>
            </div>
          </div>
        </div>

        {/* Center: The Game Core */}
        <div className="lg:col-span-6 flex flex-col items-center gap-8">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-magenta" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-4 border-r-4 border-magenta" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-4 border-l-4 border-magenta" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-magenta" />
            
            <SnakeGame />
          </div>
        </div>

        {/* Right: Audio Module */}
        <div className="lg:col-span-3 space-y-6">
          <MusicPlayer />
          
          <div className="pixel-border p-4 bg-magenta/10 border-magenta">
            <h3 className="font-pixel text-[10px] text-magenta mb-2">NOTICE_</h3>
            <p className="text-[10px] text-magenta/80 leading-relaxed">
              UNAUTHORIZED_ACCESS_TO_CORE_SNAKE_PROTOCOL_IS_STRICTLY_PROHIBITED_BY_THE_VOID_AUTHORITY.
            </p>
          </div>
        </div>
      </main>

      {/* Footer / Data Stream */}
      <footer className="fixed bottom-0 left-0 w-full bg-bg border-t-4 border-cyan p-2 z-20 flex justify-between items-center overflow-hidden">
        <div className="flex gap-4 animate-[noise_5s_infinite] whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-[10px] text-cyan/20">
              01010111 01001000 01001001 01010100 01000101 01011111 01010110 01001111 01001001 01000100
            </span>
          ))}
        </div>
        <div className="bg-cyan text-bg px-4 py-1 font-pixel text-[10px] z-30">
          TERMINAL_ACTIVE
        </div>
      </footer>
    </div>
  );
}
