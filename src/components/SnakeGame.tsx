import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GameState } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' = 'UP';

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: { x: 5, y: 5 },
    direction: INITIAL_DIRECTION,
    score: 0,
    isGameOver: false,
  });
  const directionRef = useRef(INITIAL_DIRECTION);
  const lastUpdateRef = useRef(0);
  const speedRef = useRef(150);

  const generateFood = useCallback((snake: { x: number; y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState({
      snake: INITIAL_SNAKE,
      food: generateFood(INITIAL_SNAKE),
      direction: INITIAL_DIRECTION,
      score: 0,
      isGameOver: false,
    });
    directionRef.current = INITIAL_DIRECTION;
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (directionRef.current !== 'DOWN') directionRef.current = 'UP'; break;
        case 'ArrowDown': if (directionRef.current !== 'UP') directionRef.current = 'DOWN'; break;
        case 'ArrowLeft': if (directionRef.current !== 'RIGHT') directionRef.current = 'LEFT'; break;
        case 'ArrowRight': if (directionRef.current !== 'LEFT') directionRef.current = 'RIGHT'; break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const update = useCallback((time: number) => {
    if (gameState.isGameOver) return;

    if (time - lastUpdateRef.current > speedRef.current) {
      lastUpdateRef.current = time;

      setGameState(prev => {
        const newSnake = [...prev.snake];
        const head = { ...newSnake[0] };

        switch (directionRef.current) {
          case 'UP': head.y -= 1; break;
          case 'DOWN': head.y += 1; break;
          case 'LEFT': head.x -= 1; break;
          case 'RIGHT': head.x += 1; break;
        }

        if (
          head.x < 0 || head.x >= GRID_SIZE ||
          head.y < 0 || head.y >= GRID_SIZE ||
          newSnake.some(segment => segment.x === head.x && segment.y === head.y)
        ) {
          return { ...prev, isGameOver: true };
        }

        newSnake.unshift(head);

        if (head.x === prev.food.x && head.y === prev.food.y) {
          return {
            ...prev,
            snake: newSnake,
            food: generateFood(newSnake),
            score: prev.score + 10,
          };
        } else {
          newSnake.pop();
          return { ...prev, snake: newSnake };
        }
      });
    }

    requestAnimationFrame(update);
  }, [gameState.isGameOver, generateFood]);

  useEffect(() => {
    const frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [update]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = '#00ffff22';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Food (Magenta Square)
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(
      gameState.food.x * cellSize + 2,
      gameState.food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );

    // Snake (Cyan Blocks)
    gameState.snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00ffff' : '#00aaaa';
      ctx.fillRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );
    });
  }, [gameState]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative pixel-border bg-bg p-1">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="bg-bg block"
        />
        {gameState.isGameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg/90 backdrop-blur-sm">
            <h2 className="text-2xl font-pixel text-magenta mb-4 animate-[glitch_0.3s_infinite]">FATAL_ERROR</h2>
            <p className="text-cyan mb-8 font-pixel text-[10px]">SCORE_LOGGED: {gameState.score}</p>
            <button
              onClick={resetGame}
              className="pixel-button"
            >
              REBOOT_SYSTEM
            </button>
          </div>
        )}
      </div>
      
      <div className="w-full flex justify-between font-pixel text-[10px] text-cyan uppercase tracking-tighter">
        <div className="flex flex-col gap-1">
          <span className="text-magenta/60">DATA_VALUE:</span>
          <span className="text-lg">{gameState.score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <span className="text-magenta/60">INPUT_MODE:</span>
          <span>KEYBOARD_ARROWS</span>
        </div>
      </div>
    </div>
  );
}
