import React, { useState } from 'react';
import { Game } from './types';
import Dashboard from './components/Dashboard';
import ActiveGameSession from './components/ActiveGameSession';
import StatsPanel from './components/StatsPanel';
import { useCloudSimulation } from './hooks/useCloudSimulation';
import { Gamepad2, Settings, User, LayoutGrid } from 'lucide-react';

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  
  // We run a simulation in the background even on dashboard for the stats panel
  const { history } = useCloudSimulation(!activeGame);

  const handlePlayGame = (game: Game) => {
    setActiveGame(game);
  };

  const handleExitGame = () => {
    setActiveGame(null);
  };

  return (
    <div className="h-screen w-screen bg-slate-950 text-slate-200 flex overflow-hidden">
      
      {/* Sidebar */}
      <div className="w-20 bg-slate-900 border-r border-slate-800 flex flex-col items-center py-6 gap-8 z-10 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/50">
           <Gamepad2 className="text-white" />
        </div>
        
        <nav className="flex flex-col gap-6 w-full items-center">
            <button className="p-3 bg-slate-800 text-blue-400 rounded-xl shadow-inner"><LayoutGrid size={24} /></button>
            <button className="p-3 text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 rounded-xl transition-all"><User size={24} /></button>
            <button className="p-3 text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 rounded-xl transition-all"><Settings size={24} /></button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm flex items-center justify-between px-8 shrink-0">
            <div className="flex items-center gap-2">
                <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded border border-green-500/20">ONLINE</span>
                <span className="text-slate-500 text-sm">Server: US-East-1</span>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="text-sm font-bold text-white">GuestUser_99</p>
                    <p className="text-xs text-slate-500">Premium Plan</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-700 border border-slate-600 overflow-hidden">
                    <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" />
                </div>
            </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto bg-[#0f172a]">
             <Dashboard onPlayGame={handlePlayGame} />
        </div>
      </div>

      {/* Stats Panel (Always visible on dashboard, hidden in game) */}
      {!activeGame && <StatsPanel history={history} />}

      {/* Game Overlay (Full Screen) */}
      {activeGame && (
        <ActiveGameSession game={activeGame} onExit={handleExitGame} />
      )}
    </div>
  );
};

export default App;
