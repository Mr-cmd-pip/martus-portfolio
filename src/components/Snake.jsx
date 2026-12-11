import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, X } from 'lucide-react';

const SIZE = 18; // grid cells per side
const CELL = 18; // canvas pixels per cell
const TICK = 120; // ms per move
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };

const fresh = () => ({
  body: [[9, 9], [8, 9], [7, 9]],
  dir: 'right',
  queue: [],
  food: [14, 9],
  dead: false,
  score: 0,
});

const color = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** Easter egg: a small snake game in a window. Keyboard or the on-screen pad; Esc closes. */
export default function Snake({ onClose }) {
  const dialogRef = useRef(null);
  const canvasRef = useRef(null);
  const game = useRef(fresh());
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);

  const draw = () => {
    const ctx = canvasRef.current.getContext('2d');
    const g = game.current;
    ctx.fillStyle = color('--bg-canvas');
    ctx.fillRect(0, 0, SIZE * CELL, SIZE * CELL);
    ctx.fillStyle = color('--accent');
    g.body.forEach(([x, y], i) => {
      ctx.globalAlpha = i === 0 ? 1 : 0.75;
      ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
    });
    ctx.globalAlpha = 1;
    // Food is a tiny flashcard
    ctx.strokeStyle = color('--text-ink');
    ctx.lineWidth = 2;
    ctx.strokeRect(g.food[0] * CELL + 3, g.food[1] * CELL + 3, CELL - 6, CELL - 6);
  };

  const turn = (dir) => {
    const g = game.current;
    const last = g.queue.length ? g.queue[g.queue.length - 1] : g.dir;
    const [lx, ly] = DIRS[last];
    const [nx, ny] = DIRS[dir];
    if (lx + nx !== 0 || ly + ny !== 0) g.queue.push(dir);
  };

  const restart = () => {
    game.current = fresh();
    setScore(0);
    setOver(false);
    draw();
  };

  const step = () => {
    const g = game.current;
    if (g.dead) return;
    if (g.queue.length) g.dir = g.queue.shift();
    const [dx, dy] = DIRS[g.dir];
    const head = [g.body[0][0] + dx, g.body[0][1] + dy];
    const hitsWall = head[0] < 0 || head[1] < 0 || head[0] >= SIZE || head[1] >= SIZE;
    if (hitsWall || g.body.some(([x, y]) => x === head[0] && y === head[1])) {
      g.dead = true;
      setOver(true);
      return;
    }
    g.body.unshift(head);
    if (head[0] === g.food[0] && head[1] === g.food[1]) {
      g.score += 1;
      setScore(g.score);
      do {
        g.food = [Math.floor(Math.random() * SIZE), Math.floor(Math.random() * SIZE)];
      } while (g.body.some(([x, y]) => x === g.food[0] && y === g.food[1]));
    } else {
      g.body.pop();
    }
    draw();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    draw();
    const timer = window.setInterval(step, TICK);
    return () => {
      window.clearInterval(timer);
      if (dialog.open) dialog.close();
    };
  }, []);

  const onKeyDown = (event) => {
    const dir = KEYS[event.key] ?? KEYS[event.key.toLowerCase?.()];
    if (dir) {
      event.preventDefault();
      turn(dir);
    } else if (event.key === 'Enter' && game.current.dead) {
      restart();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Snake game"
      onKeyDown={onKeyDown}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="pdialog w-auto"
    >
      <div className="win-bar">
        <span aria-hidden="true">snake.exe</span>
        <button type="button" className="pdialog-close" onClick={() => dialogRef.current.close()}>
          <X className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Close game</span>
        </button>
      </div>
      <div className="p-4 sm:p-5">
        <p className="mb-3 font-display text-ink" aria-hidden="true">
          score {score}
        </p>
        <canvas
          ref={canvasRef}
          width={SIZE * CELL}
          height={SIZE * CELL}
          aria-label="Snake play field"
          className="mx-auto block h-auto w-full max-w-[324px] border-2 border-ink"
        />
        <p className="sr-only" role="status">
          {over ? `Game over. Score ${score}.` : ''}
        </p>

        {over ? (
          <button type="button" onClick={restart} className="btn btn-primary btn-sm mt-4 w-full">
            Game over, score {score}. Play again
          </button>
        ) : (
          <p className="mt-3 text-sm text-muted">Arrow keys or WASD. Esc to quit.</p>
        )}

        {/* Touch pad */}
        <div className="mt-3 grid grid-cols-3 gap-2 sm:hidden">
          {[
            ['up', ArrowUp, 'col-start-2'],
            ['left', ArrowLeft, 'col-start-1 row-start-2'],
            ['down', ArrowDown, 'col-start-2 row-start-2'],
            ['right', ArrowRight, 'col-start-3 row-start-2'],
          ].map(([dir, Icon, place]) => (
            <button key={dir} type="button" onClick={() => turn(dir)} className={`btn-icon w-full ${place}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">{dir}</span>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
