import React from 'react';
import { NetworkStats, StreamQuality } from '../types';
import { Wifi, Activity, Cpu, Box, AlertTriangle } from 'lucide-react';

interface CloudHUDProps {
  stats: NetworkStats;
  quality: StreamQuality;
  aiMessage: string;
}

const CloudHUD: React.FC<CloudHUDProps> = ({ stats, quality, aiMessage }) => {
  // Determine color based on quality
  const getQualityColor = () => {
    switch (quality) {
      case StreamQuality.LOW: return 'text-red-500';
      case StreamQuality.MEDIUM: return 'text-yellow-500';
      case StreamQuality.HIGH: return 'text-blue-400';
      case StreamQuality.ULTRA: return 'text-green-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="absolute top-4 right-4 w-64 bg-black/80 backdrop-blur-md border border-white/10 rounded-lg p-4 text-xs font-mono text-gray-300 z-50 pointer-events-none select-none">
      <div className="flex justify-between items-center mb-2 border-b border-white/10 pb-2">
        <span className="font-bold text-white flex items-center gap-2">
          <Activity size={14} /> NEBULA CLOUD
        </span>
        <span className="text-green-500 animate-pulse">● LIVE</span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="flex items-center gap-1"><Wifi size={12}/> Latency</span>
          <span className={stats.latency > 100 ? 'text-red-500' : 'text-blue-300'}>
            {Math.round(stats.latency)} ms
          </span>
        </div>
        
        <div className="flex justify-between">
          <span className="flex items-center gap-1"><Activity size={12}/> Bitrate</span>
          <span>{Math.round(stats.bandwidth)} Mbps</span>
        </div>

        <div className="flex justify-between">
          <span className="flex items-center gap-1"><Cpu size={12}/> Server Load</span>
          <span className={stats.serverLoad > 85 ? 'text-red-500' : 'text-gray-300'}>
            {Math.round(stats.serverLoad)}%
          </span>
        </div>

        <div className="flex justify-between">
          <span className="flex items-center gap-1"><Box size={12}/> Packet Loss</span>
          <span className={stats.packetLoss > 2 ? 'text-red-500' : 'text-green-400'}>
            {stats.packetLoss.toFixed(2)}%
          </span>
        </div>

        <div className="flex justify-between mt-2 pt-2 border-t border-white/10">
          <span className="font-bold text-white">Stream Quality</span>
          <span className={`font-bold ${getQualityColor()}`}>{quality}</span>
        </div>
      </div>

      <div className="mt-3 bg-blue-900/30 border border-blue-500/30 p-2 rounded">
        <div className="flex items-center gap-2 text-blue-400 mb-1">
          <Cpu size={14} />
          <span className="font-bold">AI OPTIMIZER</span>
        </div>
        <p className="text-[10px] leading-tight text-blue-200">
           {aiMessage}
        </p>
      </div>
      
      {stats.packetLoss > 4 && (
        <div className="mt-2 flex items-center gap-2 text-red-500 animate-pulse">
            <AlertTriangle size={14} />
            <span>Connection Unstable</span>
        </div>
      )}
    </div>
  );
};

export default CloudHUD;
