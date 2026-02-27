import React, { useState } from 'react';
import { Game } from '../types';
import CanvasGame from './CanvasGame';
import CloudHUD from './CloudHUD';
import { useCloudSimulation } from '../hooks/useCloudSimulation';
import { X, Maximize2 } from 'lucide-react';
import { StreamQuality } from '../types';

interface ActiveGameSessionProps {
  game: Game;
  onExit: () => void;
}

const ActiveGameSession: React.FC<ActiveGameSessionProps> = ({ game, onExit }) => {
  const { stats, quality, aiMessage } = useCloudSimulation(true);
  const [score, setScore] = useState(0);

  // Apply visual effects based on quality
  const getBlurClass = () => {
    switch(quality) {
        case StreamQuality.LOW: return 'grayscale-[50%] blur-[2px]';
        case StreamQuality.MEDIUM: return 'blur-[0.5px]';
        default: return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Header Bar */}
      <div className="h-12 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
            <span className="font-display font-bold text-lg text-white">{game.title}</span>
            <span className="px-2 py-0.5 rounded bg-slate-700 text-xs text-slate-300">CLOUD SESSION ID: #829X9</span>
        </div>
        <button 
            onClick={onExit}
            className="flex items-center gap-2 px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded text-sm font-bold transition-colors"
        >
            <X size={16} /> EXIT SESSION
        </button>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-neutral-900">
        
        {/* The Game Canvas Container with simulated stream artifacts */}
        <div className={`relative transition-all duration-1000 ${getBlurClass()}`}>
            <CanvasGame game={game} onScoreUpdate={setScore} isPaused={false} />
            
            {/* Scanline effect for retro/stream feel */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] opacity-20"></div>
        </div>

        {/* HUD Overlay */}
        <CloudHUD stats={stats} quality={quality} aiMessage={aiMessage} />

        {/* Controls Hint */}
        <div className="absolute bottom-8 left-8 text-white/50 text-sm font-mono bg-black/50 p-2 rounded">
            <p>CONTROLS:</p>
            <p>MOVE: WASD / Arrows</p>
            {game.type === 'SHOOTER' && <p>SHOOT: Space</p>}
        </div>
      </div>
    </div>
  );
};

export default ActiveGameSession;
