import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "VOID_DREAMS",
    artist: "NEON_SYNTH",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/cyber/200/200",
  },
  {
    id: 2,
    title: "DRIVE_BY_NIGHT",
    artist: "RETRO_WAVE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/night/200/200",
  },
  {
    id: 3,
    title: "DIGITAL_HORIZON",
    artist: "GLITCH_MASTER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/digital/200/200",
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) audioRef.current.play();
  }, [currentTrackIndex]);

  const onTimeUpdate = () => {
    if (audioRef.current) setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) setDuration(audioRef.current.duration);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md pixel-border bg-bg p-6">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={skipForward}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <div className="relative pixel-border p-1 bg-cyan">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-16 h-16 object-cover grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="flex-1 overflow-hidden">
          <h3 className="text-sm font-pixel text-magenta truncate tracking-tighter">{currentTrack.title}</h3>
          <p className="text-[10px] text-cyan/60 font-pixel mt-1">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="relative h-4 w-full bg-cyan/10 pixel-border border-cyan/20">
          <div
            className="absolute top-0 left-0 h-full bg-magenta transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex justify-between text-[10px] font-pixel text-cyan/40">
          <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="flex items-center justify-center gap-4">
          <button onClick={skipBackward} className="p-2 text-cyan hover:text-magenta transition-colors">
            <SkipBack size={20} />
          </button>
          
          <button
            onClick={togglePlay}
            className="pixel-button w-12 h-12 flex items-center justify-center"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          
          <button onClick={skipForward} className="p-2 text-cyan hover:text-magenta transition-colors">
            <SkipForward size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
