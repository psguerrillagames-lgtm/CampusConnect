import { useEffect, useRef } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (reduced || isTouch) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const MAX_POINTS = 34;
    const trail: TrailPoint[] = [];

    let mx = width / 2;
    let my = height / 2;
    let hx = mx;
    let hy = my;
    let active = false;
    let hoveringInteractive = false;
    let pressed = false;
    let expandMix = 0;
    let opacity = 0;
    let frameId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        active = true;
        hx = mx;
        hy = my;
        trail.length = 0;
        for (let i = 0; i < 12; i++) {
          trail.push({ x: mx, y: my, age: i / 12 });
        }
      }
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        target?.closest('.cursor-target, a, button, input, select, textarea, label')
      );
    };

    const onMouseDown = () => {
      pressed = true;
    };

    const onMouseUp = () => {
      pressed = false;
    };

    const onMouseLeave = () => {
      active = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const draw = (now: number) => {
      const time = now * 0.0045;
      ctx.clearRect(0, 0, width, height);

      const targetOpacity = active ? 1 : 0;
      opacity += (targetOpacity - opacity) * 0.14;

      const targetExpand = hoveringInteractive ? 1 : 0;
      expandMix += (targetExpand - expandMix) * 0.16;

      if (opacity > 0.01) {
        // Smooth head interpolation
        hx += (mx - hx) * 0.32;
        hy += (my - hy) * 0.32;

        // Push head to trail
        trail.unshift({ x: hx, y: hy, age: 0 });
        if (trail.length > MAX_POINTS) {
          trail.pop();
        }

        // Gently relax trailing points so ribbon flows organically even when slowing down
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          curr.x += (prev.x - curr.x) * 0.22;
          curr.y += (prev.y - curr.y) * 0.22;
          curr.age = i / Math.max(trail.length - 1, 1);
        }

        const hueBase = (now * 0.09) % 360;

        // 1. Wavy colorful length (flowing multi-hue sine-displaced ribbon)
        if (trail.length > 2) {
          const wavyPoints: { x: number; y: number }[] = [];

          for (let i = 0; i < trail.length; i++) {
            const p = trail[i];
            const tNorm = i / (trail.length - 1);
            const prev = trail[Math.max(0, i - 1)];
            const next = trail[Math.min(trail.length - 1, i + 1)];
            const dx = next.x - prev.x;
            const dy = next.y - prev.y;
            const len = Math.hypot(dx, dy) || 1;

            // Normal perpendicular to motion direction
            const nx = -dy / len;
            const ny = dx / len;

            // Envelope peaks along mid-tail and tapers at head & tail tip
            const envelope = Math.sin(tNorm * Math.PI);
            const speedBoost = Math.min(1.6, 0.75 + len * 0.045);
            const waveAmp = (7.5 + expandMix * 4.5) * envelope * speedBoost;
            const waveOffset = Math.sin(time * 2.2 - i * 0.58) * waveAmp;

            wavyPoints.push({
              x: p.x + nx * waveOffset,
              y: p.y + ny * waveOffset,
            });
          }

          // Outer soft colorful glow ribbon
          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          for (let i = 0; i < wavyPoints.length - 1; i++) {
            const p0 = wavyPoints[i];
            const p1 = wavyPoints[i + 1];
            const ratio = 1 - i / (wavyPoints.length - 1);
            const hue = (hueBase + i * 11) % 360;

            // Soft outer aura
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `hsla(${hue}, 95%, 58%, ${opacity * ratio * 0.24})`;
            ctx.lineWidth = (13 + expandMix * 5) * ratio;
            ctx.stroke();

            // Crisp vibrant core wave
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `hsla(${hue}, 96%, 54%, ${opacity * ratio * 0.92})`;
            ctx.lineWidth = (4.8 + expandMix * 1.8) * ratio;
            ctx.stroke();
          }

          // Secondary harmonic accent wave (offset phase for braided colorful wavy effect)
          for (let i = 1; i < trail.length - 2; i++) {
            const pA = trail[i];
            const pB = trail[i + 1];
            const tNorm = i / (trail.length - 1);
            const dx = pB.x - pA.x;
            const dy = pB.y - pA.y;
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len;
            const ny = dx / len;

            const env = Math.sin(tNorm * Math.PI);
            const offA = Math.cos(time * 2.6 - i * 0.65) * 6.5 * env;
            const offB = Math.cos(time * 2.6 - (i + 1) * 0.65) * 6.5 * env;
            const ratio = 1 - tNorm;
            const hue = (hueBase + 140 + i * 12) % 360;

            ctx.beginPath();
            ctx.moveTo(pA.x + nx * offA, pA.y + ny * offA);
            ctx.lineTo(pB.x + nx * offB, pB.y + ny * offB);
            ctx.strokeStyle = `hsla(${hue}, 95%, 60%, ${opacity * ratio * 0.55})`;
            ctx.lineWidth = 2.2 * ratio;
            ctx.stroke();
          }

          ctx.restore();
        }

        // 2. Wavy oscillating colorful ring (the wavy cursor head)
        const baseRadius = (16 + expandMix * 10) * (pressed ? 0.84 : 1);
        const wavePetals = 6;
        const ringWaveAmp = 2.4 + expandMix * 2.1;
        const segments = 64;

        ctx.save();
        ctx.beginPath();
        for (let s = 0; s <= segments; s++) {
          const angle = (s / segments) * Math.PI * 2;
          const r =
            baseRadius +
            Math.sin(angle * wavePetals + time * 1.8) * ringWaveAmp +
            Math.cos(angle * 3 - time * 1.3) * (ringWaveAmp * 0.55);
          const px = hx + Math.cos(angle) * r;
          const py = hy + Math.sin(angle) * r;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        const ringGrad = ctx.createLinearGradient(
          hx - baseRadius,
          hy - baseRadius,
          hx + baseRadius,
          hy + baseRadius
        );
        ringGrad.addColorStop(0, `hsla(${hueBase}, 95%, 54%, ${opacity})`);
        ringGrad.addColorStop(0.35, `hsla(${(hueBase + 75) % 360}, 95%, 52%, ${opacity})`);
        ringGrad.addColorStop(0.7, `hsla(${(hueBase + 165) % 360}, 95%, 52%, ${opacity})`);
        ringGrad.addColorStop(1, `hsla(${(hueBase + 260) % 360}, 95%, 56%, ${opacity})`);

        if (expandMix > 0.05) {
          ctx.fillStyle = `hsla(${(hueBase + 35) % 360}, 95%, 58%, ${
            opacity * expandMix * 0.12
          })`;
          ctx.fill();
        }

        ctx.strokeStyle = ringGrad;
        ctx.lineWidth = 2.2 + expandMix * 0.8;
        ctx.stroke();

        // 3. Crisp center pointer dot
        ctx.beginPath();
        ctx.arc(mx, my, pressed ? 3 : 4, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${(hueBase + 20) % 360}, 95%, 48%, ${opacity})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.9})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();
      }

      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
}
