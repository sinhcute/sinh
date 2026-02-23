
import React, { useEffect, useRef } from 'react';

const Fireworks: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    const colors = ['#ff0044', '#00ffcc', '#aa00ff', '#ffff00', '#ff8800'];

    class Particle {
      x: number; y: number; sx: number; sy: number; color: string; life: number;
      constructor(x: number, y: number) {
        this.x = x; this.y = y;
        this.sx = (Math.random() - 0.5) * 10;
        this.sy = (Math.random() - 0.5) * 10;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.life = 100;
      }
      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      update() {
        this.x += this.sx;
        this.y += this.sy;
        this.sy += 0.1;
        this.life -= 1;
      }
    }

    const fire = (x: number, y: number) => {
      for (let i = 0; i < 50; i++) particles.push(new Particle(x, y));
    };

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (frame % 30 === 0) fire(Math.random() * canvas.width, Math.random() * canvas.height * 0.5);
      particles.forEach((p, i) => {
        p.update(); p.draw();
        if (p.life <= 0) particles.splice(i, 1);
      });
      frame++;
      if (active) requestAnimationFrame(animate);
    };

    animate();
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[100]" />;
};

export default Fireworks;
