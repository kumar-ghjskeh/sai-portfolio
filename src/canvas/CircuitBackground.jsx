import { useRef, useEffect } from 'react';

export default function CircuitBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let traces = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      buildTraces();
    };

    function buildTraces() {
      traces = [];
      const count = Math.floor(window.innerWidth / 80);
      for (let i = 0; i < count; i++) {
        traces.push(createTrace());
      }
    }

    const TRACE_COLORS = [
      { line: 'rgba(232,17,45,0.06)', dot: 'rgba(232,17,45,0.55)' },  // red
      { line: 'rgba(255,194,51,0.05)', dot: 'rgba(255,194,51,0.5)' }, // gold
      { line: 'rgba(27,73,224,0.05)', dot: 'rgba(27,73,224,0.5)' },   // blue
    ];

    function createTrace() {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const length = 60 + Math.random() * 140;
      const horizontal = Math.random() > 0.5;
      const pulse = Math.random();
      const speed = 0.002 + Math.random() * 0.004;
      const color = TRACE_COLORS[Math.floor(Math.random() * TRACE_COLORS.length)];
      return { x, y, length, horizontal, pulse, speed, color, branches: [] };
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      traces.forEach((tr) => {
        tr.pulse = (tr.pulse + tr.speed) % 1;

        ctx.beginPath();
        const x2 = tr.horizontal ? tr.x + tr.length : tr.x;
        const y2 = tr.horizontal ? tr.y : tr.y + tr.length;

        ctx.strokeStyle = tr.color.line;
        ctx.lineWidth = 1;
        ctx.moveTo(tr.x, tr.y);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        const px = tr.x + (x2 - tr.x) * tr.pulse;
        const py = tr.y + (y2 - tr.y) * tr.pulse;
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = tr.color.dot;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(tr.x, tr.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = tr.color.line;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
