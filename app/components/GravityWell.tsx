'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Pause, 
  Play, 
  X, 
  Volume2, 
  VolumeX,
  Rocket
} from 'lucide-react';

interface GravityWellProps {
  duration: number; // Duration in minutes
  onComplete?: () => void;
  onAbort?: () => void;
}

export default function GravityWell({ 
  duration, 
  onComplete, 
  onAbort 
}: GravityWellProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [gravityDepth, setGravityDepth] = useState(5);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const totalSeconds = duration * 60;
  const remainingSeconds = totalSeconds - elapsedSeconds;
  const progress = (elapsedSeconds / totalSeconds) * 100;

  // ESC key to abort
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onAbort) {
        onAbort();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onAbort]);

  // Timer logic
  useEffect(() => {
    if (isPaused || elapsedSeconds >= totalSeconds) {
      if (elapsedSeconds >= totalSeconds && onComplete) {
        onComplete();
      }
      return;
    }

    const interval = setInterval(() => {
      setElapsedSeconds(prev => {
        const next = prev + 1;
        if (next >= totalSeconds && onComplete) {
          setTimeout(onComplete, 0);
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused, elapsedSeconds, totalSeconds, onComplete]);

  // Gravity depth increases as focus deepens
  useEffect(() => {
    const progressPercent = (elapsedSeconds / totalSeconds) * 100;
    if (progressPercent < 20) setGravityDepth(2);
    else if (progressPercent < 40) setGravityDepth(4);
    else if (progressPercent < 60) setGravityDepth(6);
    else if (progressPercent < 80) setGravityDepth(8);
    else setGravityDepth(10);
  }, [elapsedSeconds, totalSeconds]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePause = () => setIsPaused(!isPaused);
  
  const handleAbort = () => {
    if (onAbort) onAbort();
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    // In a real implementation, you'd play/pause ambient space sounds here
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ backgroundColor: '#0A0E1A' }}
    >
      {/* Starfield Background */}
      <div className="absolute inset-0 starfield">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Gravity Depth Meter */}
      <motion.div 
        className="absolute left-8 top-1/2 -translate-y-1/2 z-10"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="glass-panel p-4 rounded-2xl">
          <div className="flex flex-col items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Rocket className="w-6 h-6 text-[#06B6D4]" />
            </motion.div>
            
            <div className="text-xs font-semibold text-[#06B6D4] tracking-wider">
              DEPTH
            </div>
            
            <div className="relative h-64 w-8 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <motion.div
                className="absolute bottom-0 w-full rounded-full"
                style={{
                  background: 'linear-gradient(to top, #06B6D4, #6B46C1)',
                  boxShadow: '0 0 20px rgba(6, 182, 212, 0.5)',
                }}
                initial={{ height: '0%' }}
                animate={{ height: `${gravityDepth * 10}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            
            <div className="text-2xl font-bold text-white">
              {gravityDepth}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Central Timer Display */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          {/* Orbital Rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="orbital-ring-1"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="orbital-ring-2"
              animate={{ rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="orbital-ring-3"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Timer Circle */}
          <div className="relative z-10 glass-panel-strong rounded-full p-12 w-96 h-96 flex flex-col items-center justify-center">
            {/* Progress Ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="3"
              />
              <motion.circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 172}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 172 }}
                animate={{ strokeDashoffset: (2 * Math.PI * 172) * (1 - progress / 100) }}
                transition={{ duration: 1 }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#6B46C1" />
                </linearGradient>
              </defs>
            </svg>

            <div className="flex flex-col items-center gap-6 z-10">
              <div className="text-sm font-semibold text-[#06B6D4] tracking-widest">
                MISSION TIME
              </div>
              
              <div className="text-7xl font-bold text-white tabular-nums">
                {formatTime(remainingSeconds)}
              </div>
              
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              
              <div className="text-sm text-white/60">
                Elapsed: {formatTime(elapsedSeconds)}
              </div>
              
              <div className="text-xs text-[#6B46C1] font-semibold">
                {progress.toFixed(0)}% COMPLETE
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sound Toggle */}
      <motion.button
        onClick={toggleSound}
        className="absolute top-8 right-8 glass-panel p-4 rounded-full hover:bg-white/10 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {soundEnabled ? (
          <Volume2 className="w-6 h-6 text-[#06B6D4]" />
        ) : (
          <VolumeX className="w-6 h-6 text-white/60" />
        )}
      </motion.button>

      {/* Control Buttons */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-6"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          onClick={togglePause}
          className="glass-panel px-8 py-4 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isPaused ? (
            <>
              <Play className="w-5 h-5 text-[#06B6D4]" />
              <span className="text-white font-semibold">RESUME</span>
            </>
          ) : (
            <>
              <Pause className="w-5 h-5 text-[#06B6D4]" />
              <span className="text-white font-semibold">PAUSE</span>
            </>
          )}
        </motion.button>

        <motion.button
          onClick={handleAbort}
          className="glass-panel-danger px-8 py-4 rounded-2xl flex items-center gap-3 hover:bg-red-500/20 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <X className="w-5 h-5 text-red-400" />
          <span className="text-red-400 font-semibold">ABORT MISSION</span>
        </motion.button>
      </motion.div>

      {/* CSS Styles */}
      <style jsx>{`
        .starfield {
          animation: twinkle 1s infinite;
        }

        .star {
          position: absolute;
          width: 2px;
          height: 2px;
          background: white;
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
          box-shadow: 0 0 4px rgba(255, 255, 255, 0.8);
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        .glass-panel {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .glass-panel-strong {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.4),
            inset 0 0 80px rgba(107, 70, 193, 0.1);
        }

        .glass-panel-danger {
          background: rgba(239, 68, 68, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(239, 68, 68, 0.3);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .orbital-ring-1,
        .orbital-ring-2,
        .orbital-ring-3 {
          position: absolute;
          border-radius: 50%;
          border: 1px solid;
          opacity: 0.3;
        }

        .orbital-ring-1 {
          width: 450px;
          height: 450px;
          border-color: #06B6D4;
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.2);
        }

        .orbital-ring-2 {
          width: 550px;
          height: 550px;
          border-color: #6B46C1;
          box-shadow: 0 0 20px rgba(107, 70, 193, 0.2);
        }

        .orbital-ring-3 {
          width: 650px;
          height: 650px;
          border-color: #06B6D4;
          border-style: dashed;
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.1);
        }
      `}</style>
    </motion.div>
  );
}

