import React, { useRef, useEffect, useState } from 'react';
import { Game } from '../types';

interface CanvasGameProps {
  game: Game;
  onScoreUpdate: (score: number) => void;
  isPaused: boolean;
}

const CanvasGame: React.FC<CanvasGameProps> = ({ game, onScoreUpdate, isPaused }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameOver, setGameOver] = useState(false);
  
  // Game State Refs (to avoid closures in animation loop)
  const scoreRef = useRef(0);
  const playerRef = useRef({ x: 400, y: 300, width: 40, height: 40, color: '#00ffcc', vx: 0, vy: 0 });
  const entitiesRef = useRef<any[]>([]); // Obstacles or Targets
  const frameIdRef = useRef<number>(0);
  const keysRef = useRef<{ [key: string]: boolean }>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keysRef.current[e.code] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keysRef.current[e.code] = false; };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const resetGame = () => {
    scoreRef.current = 0;
    setGameOver(false);
    onScoreUpdate(0);
    entitiesRef.current = [];
    playerRef.current = { x: 400, y: 300, width: 40, height: 40, color: '#00ffcc', vx: 0, vy: 0 };
    
    if (game.type === 'RACING') {
      playerRef.current.x = 400;
      playerRef.current.y = 500;
    }
  };

  useEffect(() => {
    resetGame();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      if (gameOver || isPaused) return;

      // Clear Canvas
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // --- GAME LOGIC ---
      const player = playerRef.current;
      const speed = 5;

      // Movement
      if (keysRef.current['ArrowUp'] || keysRef.current['KeyW']) player.y -= speed;
      if (keysRef.current['ArrowDown'] || keysRef.current['KeyS']) player.y += speed;
      if (keysRef.current['ArrowLeft'] || keysRef.current['KeyA']) player.x -= speed;
      if (keysRef.current['ArrowRight'] || keysRef.current['KeyD']) player.x += speed;

      // Boundaries
      player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
      player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));

      // 1. RACING LOGIC
      if (game.type === 'RACING') {
        // Draw Road
        ctx.fillStyle = '#334155';
        ctx.fillRect(200, 0, 400, canvas.height);
        
        // Dashed Lines
        ctx.strokeStyle = '#f8fafc';
        ctx.setLineDash([20, 20]);
        ctx.beginPath();
        ctx.moveTo(400, 0);
        ctx.lineTo(400, canvas.height);
        ctx.stroke();

        // Spawn Obstacles
        if (Math.random() < 0.05) {
          entitiesRef.current.push({ x: 200 + Math.random() * 360, y: -50, w: 40, h: 40, color: '#ef4444', type: 'obstacle' });
        }

        // Update Entities
        entitiesRef.current.forEach((entity, index) => {
          entity.y += 7; // Speed of obstacles
          ctx.fillStyle = entity.color;
          ctx.fillRect(entity.x, entity.y, entity.w, entity.h);

          // Collision
          if (
            player.x < entity.x + entity.w &&
            player.x + player.width > entity.x &&
            player.y < entity.y + entity.h &&
            player.height + player.y > entity.y
          ) {
            setGameOver(true);
          }

          if (entity.y > canvas.height) {
            entitiesRef.current.splice(index, 1);
            scoreRef.current += 10;
            onScoreUpdate(scoreRef.current);
          }
        });
      }

      // 2. SHOOTER LOGIC
      if (game.type === 'SHOOTER') {
         // Draw Crosshair
         // Player is crosshair in shooter mode
         player.color = '#fff';

         // Spawn Targets
         if (Math.random() < 0.03) {
            entitiesRef.current.push({ x: Math.random() * (canvas.width - 30), y: Math.random() * (canvas.height - 30), w: 30, h: 30, color: '#ef4444', type: 'target', life: 100 });
         }

         // Update Targets
         entitiesRef.current.forEach((entity, index) => {
           entity.life -= 1;
           ctx.fillStyle = entity.color;
           ctx.fillRect(entity.x, entity.y, entity.w, entity.h);
           
           // Simple "Shrink" effect for life
           ctx.strokeStyle = '#fff';
           ctx.strokeRect(entity.x, entity.y, entity.w, entity.h);

           if (entity.life <= 0) {
             // Missed target
             entitiesRef.current.splice(index, 1);
           }
         });

         // Shooting (Spacebar)
         if (keysRef.current['Space']) {
            // Check collision with targets
            // Simple debounce can be added here, but for now we just clear hits immediately
             entitiesRef.current.forEach((entity, index) => {
                 if (
                    player.x < entity.x + entity.w &&
                    player.x + player.width > entity.x &&
                    player.y < entity.y + entity.h &&
                    player.height + player.y > entity.y
                 ) {
                     entitiesRef.current.splice(index, 1);
                     scoreRef.current += 50;
                     onScoreUpdate(scoreRef.current);
                 }
             });
             // Draw laser
             ctx.fillStyle = 'rgba(255, 255, 0, 0.5)';
             ctx.fillRect(player.x, player.y, player.width, player.height);
         }
      }

      // 3. COLLECTOR LOGIC
      if (game.type === 'COLLECTOR') {
          // Spawn Coins
          if (Math.random() < 0.04) {
             entitiesRef.current.push({ x: Math.random() * (canvas.width - 20), y: Math.random() * (canvas.height - 20), w: 20, h: 20, color: '#fbbf24', type: 'coin' });
          }

          entitiesRef.current.forEach((entity, index) => {
             ctx.fillStyle = entity.color;
             ctx.beginPath();
             ctx.arc(entity.x + 10, entity.y + 10, 10, 0, Math.PI * 2);
             ctx.fill();

             // Collection
             if (
                player.x < entity.x + entity.w &&
                player.x + player.width > entity.x &&
                player.y < entity.y + entity.h &&
                player.height + player.y > entity.y
             ) {
                 entitiesRef.current.splice(index, 1);
                 scoreRef.current += 100;
                 onScoreUpdate(scoreRef.current);
             }
          });
      }

      // Draw Player
      ctx.fillStyle = player.color;
      ctx.fillRect(player.x, player.y, player.width, player.height);

      // Draw Score overlay in game
      ctx.fillStyle = '#fff';
      ctx.font = '20px Orbitron';
      ctx.fillText(`Score: ${scoreRef.current}`, 20, 30);

      frameIdRef.current = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(frameIdRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game, gameOver, isPaused]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="bg-slate-900 border border-slate-700 shadow-2xl rounded-sm max-w-full max-h-full"
      />
      {gameOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-10">
          <h2 className="text-4xl font-display text-red-500 mb-4">GAME OVER</h2>
          <p className="text-xl text-white mb-6">Final Score: {scoreRef.current}</p>
          <button 
            onClick={resetGame}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded shadow-lg"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default CanvasGame;
