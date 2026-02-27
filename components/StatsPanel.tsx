import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { NetworkStats } from '../types';

interface StatsPanelProps {
  history: NetworkStats[];
}

const StatsPanel: React.FC<StatsPanelProps> = ({ history }) => {
  if (history.length < 2) return null;

  return (
    <div className="bg-slate-900 border-l border-slate-700 w-80 flex flex-col h-full overflow-hidden shrink-0">
        <div className="p-5 border-b border-slate-800">
            <h2 className="text-white font-display font-bold text-sm">LIVE TELEMETRY</h2>
            <p className="text-xs text-slate-500">Real-time node diagnostics</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
            
            {/* Latency Chart */}
            <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700">
                <h3 className="text-xs text-slate-400 mb-2 uppercase font-bold tracking-wider">Latency (ms)</h3>
                <div className="h-32">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={history}>
                            <defs>
                                <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} itemStyle={{ fontSize: 10 }} />
                            <Area type="monotone" dataKey="latency" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLatency)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bandwidth Chart */}
            <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700">
                <h3 className="text-xs text-slate-400 mb-2 uppercase font-bold tracking-wider">Bandwidth (Mbps)</h3>
                <div className="h-32">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={history}>
                            <defs>
                                <linearGradient id="colorBandwidth" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} itemStyle={{ fontSize: 10 }} />
                            <Area type="monotone" dataKey="bandwidth" stroke="#10b981" fillOpacity={1} fill="url(#colorBandwidth)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Server Load Chart */}
            <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700">
                <h3 className="text-xs text-slate-400 mb-2 uppercase font-bold tracking-wider">Server Load (%)</h3>
                <div className="h-32">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={history}>
                            <defs>
                                <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} itemStyle={{ fontSize: 10 }} />
                            <Area type="monotone" dataKey="serverLoad" stroke="#ef4444" fillOpacity={1} fill="url(#colorLoad)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

             <div className="p-3 bg-blue-900/20 border border-blue-500/20 rounded text-[10px] text-blue-200">
                <p>AI Node: <strong>US-EAST-VA-04</strong></p>
                <p>GPU: <strong>NVIDIA A100 (Virtual)</strong></p>
                <p>Encoder: <strong>AV1 / H.265</strong></p>
            </div>
        </div>
    </div>
  );
};

export default StatsPanel;
