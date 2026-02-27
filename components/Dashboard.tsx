import React from 'react';
import { Game } from '../types';
import { Play, SignalHigh, Info } from 'lucide-react';
import { GAMES } from '../constants';

interface DashboardProps {
  onPlayGame: (game: Game) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onPlayGame }) => {
  return (
    <div className="p-8 pb-20">
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden mb-10 h-80 group cursor-pointer shadow-2xl shadow-blue-900/20 border border-slate-700">
        <img 
            src="https://picsum.photos/seed/cyberpunk/1200/600" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="Featured"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent flex flex-col justify-end p-8">
            <span className="text-blue-400 font-bold tracking-widest text-sm mb-2">FEATURED</span>
            <h1 className="text-5xl font-display font-bold text-white mb-4">NEON NIGHT CITY</h1>
            <p className="text-slate-300 max-w-xl mb-6 text-lg">Experience the next generation of open-world immersion. Streamed instantly from our RTX 5090 clusters.</p>
            <div className="flex gap-4">
                <button 
                    onClick={() => onPlayGame(GAMES.find(g => g.id === 'cyberpunk-clone')!)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-bold transition-all transform hover:translate-y-[-2px] shadow-lg shadow-blue-600/30"
                >
                    <Play fill="currentColor" size={20} /> PLAY NOW
                </button>
            </div>
        </div>
      </div>

      {/* Game Grid */}
      <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
        <SignalHigh className="text-green-500" /> AVAILABLE GAMES
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {GAMES.map((game) => (
            <div 
                key={game.id} 
                className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all group hover:bg-slate-800 relative"
            >
                <div className="relative h-48 overflow-hidden">
                    <img 
                        src={game.image} 
                        alt={game.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-white border border-white/10">
                        {game.tier}
                    </div>
                </div>
                
                <div className="p-5">
                    <h3 className="text-xl font-bold text-white mb-1">{game.title}</h3>
                    <p className="text-slate-400 text-sm mb-4">{game.genre}</p>
                    
                    <div className="flex items-center justify-between mt-4">
                        <div className="flex flex-col">
                            <span className="text-[10px] text-slate-500 uppercase font-bold">Req. Bandwidth</span>
                            <span className="text-xs text-slate-300 font-mono">{game.minBandwidth} Mbps</span>
                        </div>
                        <button 
                            onClick={() => onPlayGame(game)}
                            className="bg-white text-slate-900 hover:bg-blue-400 hover:text-white p-3 rounded-full transition-colors shadow-lg"
                        >
                            <Play fill="currentColor" size={20} />
                        </button>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
