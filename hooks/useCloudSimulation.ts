import { useState, useEffect, useRef } from 'react';
import { NetworkStats, StreamQuality } from '../types';

export const useCloudSimulation = (active: boolean) => {
  const [stats, setStats] = useState<NetworkStats>({
    latency: 25,
    bandwidth: 100,
    packetLoss: 0,
    fps: 60,
    serverLoad: 40,
  });

  const [quality, setQuality] = useState<StreamQuality>(StreamQuality.HIGH);
  const [history, setHistory] = useState<NetworkStats[]>([]);
  const [aiMessage, setAiMessage] = useState<string>("System Nominal");

  const statsRef = useRef(stats);

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      setStats((prev) => {
        // Simulate fluctuations
        const latencySpike = Math.random() > 0.9 ? Math.random() * 100 : 0;
        const bandwidthDip = Math.random() > 0.85 ? Math.random() * 40 : 0;

        const newStats = {
          latency: Math.max(5, Math.min(200, prev.latency + (Math.random() * 10 - 5) + latencySpike)),
          bandwidth: Math.max(5, Math.min(1000, prev.bandwidth + (Math.random() * 20 - 10) - bandwidthDip)),
          packetLoss: Math.random() > 0.95 ? Math.random() * 5 : 0,
          fps: Math.max(10, Math.min(144, prev.fps + (Math.random() * 5 - 2.5))),
          serverLoad: Math.max(20, Math.min(99, prev.serverLoad + (Math.random() * 5 - 2)))
        };

        statsRef.current = newStats;
        return newStats;
      });

      // Update history for charts
      setHistory(prev => {
        const newHistory = [...prev, statsRef.current];
        if (newHistory.length > 20) newHistory.shift();
        return newHistory;
      });

      // AI Logic
      const current = statsRef.current;
      
      if (current.latency > 120 || current.packetLoss > 2) {
        setQuality(StreamQuality.LOW);
        setAiMessage("Network unstable. Reducing bitrate to preserve responsiveness.");
      } else if (current.bandwidth < 25) {
        setQuality(StreamQuality.MEDIUM);
        setAiMessage("Bandwidth constrained. Optimizing compression.");
      } else if (current.serverLoad > 90) {
        setQuality(StreamQuality.HIGH); // Keep high but warn
        setAiMessage("Server load critical. Allocating auxiliary rendering cores.");
      } else {
        setQuality(StreamQuality.ULTRA);
        setAiMessage("Connection optimal. Upscaling to 4K resolution.");
      }

    }, 1000);

    return () => clearInterval(interval);
  }, [active]);

  return { stats, quality, history, aiMessage };
};
