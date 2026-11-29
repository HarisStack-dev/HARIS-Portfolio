import {useEffect, useRef} from 'react';

type CrystalHue = 'white' | 'red' | 'green' | 'yellow';

interface Particle {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  vx: number;
  vy: number;
  ix: number;
  iy: number;
  depth: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isFacet: boolean;
  hue: CrystalHue;
}

const DARK_PALETTE: Record<
  CrystalHue,
  {core: string; mid: string; halo: string}
> = {
  white: {
    core: '255, 255, 255',
    mid: '224, 242, 254',
    halo: '240, 249, 255',
  },
  red: {
    core: '255, 138, 152',
    mid: '244, 63, 94',
    halo: '251, 113, 133',
  },
  green: {
    core: '134, 255, 196',
    mid: '16, 185, 129',
    halo: '52, 211, 153',
  },
  yellow: {
    core: '255, 232, 128',
    mid: '250, 204, 21',
    halo: '253, 224, 71',
  },
};

const LIGHT_PALETTE: Record<
  CrystalHue,
  {core: string; mid: string; halo: string}
> = {
  white: {
    core: '14, 165, 233',
    mid: '56, 189, 248',
    halo: '125, 211, 252',
  },
  red: {
    core: '225, 29, 72',
    mid: '244, 63, 94',
    halo: '251, 113, 133',
  },
  green: {
    core: '5, 150, 105',
    mid: '16, 185, 129',
    halo: '52, 211, 153',
  },
  yellow: {
    core: '217, 152, 6',
    mid: '245, 158, 11',
    halo: '250, 204, 21',
  },
};

export default function CrystalParticles({
  theme = 'dark',
}: {
  theme?: 'dark' | 'light';
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let targetScrollY = window.scrollY;
    let smoothScrollY = window.scrollY;

    // Smoothed cursor state for particle interaction & aura
    let pointerActive = false;
    let pointerTargetX = width * 0.5;
    let pointerTargetY = height * 0.5;
    let pointerX = pointerTargetX;
    let pointerY = pointerTargetY;
    let pointerEnergy = 0;

    const createParticles = () => {
      const area = width * height;
      const count = Math.min(245, Math.max(115, Math.round(area / 7200)));
      const hueCycle: CrystalHue[] = [
        'yellow',
        'red',
        'yellow',
        'green',
        'yellow',
        'white',
        'yellow',
        'red',
        'green',
        'yellow',
      ];
      particles = Array.from({length: count}, (_, idx) => {
        const depth = 0.25 + Math.random() * 0.75;
        const isFacet = idx % 5 === 0;
        const hue = hueCycle[idx % hueCycle.length];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isFacet
            ? 1.55 + Math.random() * 1.25
            : 0.7 + Math.random() * 1.45 * depth,
          baseAlpha: isFacet
            ? 0.52 + Math.random() * 0.4
            : 0.22 + Math.random() * 0.52 * depth,
          vx: (Math.random() - 0.5) * 14 * depth,
          vy: -(7.5 + Math.random() * 15.5) * depth,
          ix: 0,
          iy: 0,
          depth,
          twinkleSpeed: 0.75 + Math.random() * 1.5,
          twinklePhase: Math.random() * Math.PI * 2,
          isFacet,
          hue,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const drawCrystalFacet = (
      x: number,
      y: number,
      size: number,
      alpha: number,
      hue: CrystalHue,
      palette: Record<CrystalHue, {core: string; mid: string; halo: string}>,
      isLight: boolean,
    ) => {
      const colors = palette[hue];
      ctx.save();
      ctx.translate(x, y);

      // Soft crystalline halo
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 4.5);
      glow.addColorStop(
        0,
        `rgba(${colors.core}, ${(alpha * (isLight ? 0.42 : 0.62)).toFixed(3)})`,
      );
      glow.addColorStop(
        0.45,
        `rgba(${colors.mid}, ${(alpha * (isLight ? 0.16 : 0.24)).toFixed(3)})`,
      );
      glow.addColorStop(1, `rgba(${colors.mid}, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, size * 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Crisp 4-point crystal glint
      const arm = size * 2.6;
      const core = size * 0.44;
      ctx.fillStyle = `rgba(${colors.core}, ${Math.min(1, alpha * (isLight ? 0.92 : 1.15)).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(0, -arm);
      ctx.quadraticCurveTo(core * 0.4, -core * 0.4, arm, 0);
      ctx.quadraticCurveTo(core * 0.4, core * 0.4, 0, arm);
      ctx.quadraticCurveTo(-core * 0.4, core * 0.4, -arm, 0);
      ctx.quadraticCurveTo(-core * 0.4, -core * 0.4, 0, -arm);
      ctx.closePath();
      ctx.fill();

      // Bright crystalline specular center
      if (hue !== 'white' && !isLight) {
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now / 1000;
      const animate = !reducedMotionQuery.matches;
      const isLight = themeRef.current === 'light';
      const palette = isLight ? LIGHT_PALETTE : DARK_PALETTE;

      smoothScrollY += (targetScrollY - smoothScrollY) * 0.08;
      pointerX += (pointerTargetX - pointerX) * 0.16;
      pointerY += (pointerTargetY - pointerY) * 0.16;
      const targetEnergy = animate && pointerActive ? 1 : 0;
      pointerEnergy += (targetEnergy - pointerEnergy) * 0.09;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient cursor glow behind the particle field
      if (pointerEnergy > 0.015) {
        const auraRadius = Math.min(300, Math.max(190, width * 0.18));
        const aura = ctx.createRadialGradient(
          pointerX,
          pointerY,
          0,
          pointerX,
          pointerY,
          auraRadius,
        );
        if (isLight) {
          aura.addColorStop(
            0,
            `rgba(14, 165, 233, ${(0.09 * pointerEnergy).toFixed(3)})`,
          );
          aura.addColorStop(
            0.5,
            `rgba(56, 189, 248, ${(0.035 * pointerEnergy).toFixed(3)})`,
          );
          aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
        } else {
          aura.addColorStop(
            0,
            `rgba(125, 211, 252, ${(0.12 * pointerEnergy).toFixed(3)})`,
          );
          aura.addColorStop(
            0.45,
            `rgba(56, 189, 248, ${(0.045 * pointerEnergy).toFixed(3)})`,
          );
          aura.addColorStop(1, 'rgba(14, 165, 233, 0)');
        }
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const interactionRadius = 175;

      for (const p of particles) {
        // Gentle parallax shift on scroll wrapped seamlessly inside viewport
        const parallaxOffset = (smoothScrollY * p.depth * 0.22) % (height + 24);
        let drawY = p.y - parallaxOffset;
        if (drawY < -12) drawY += height + 24;
        if (drawY > height + 12) drawY -= height + 24;

        let proximity = 0;

        if (animate) {
          if (pointerEnergy > 0.02) {
            const dx = p.x - pointerX;
            const dy = drawY - pointerY;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0.25 && distSq < interactionRadius * interactionRadius) {
              const dist = Math.sqrt(distSq);
              proximity = 1 - dist / interactionRadius;
              const nx = dx / dist;
              const ny = dy / dist;
              const pushStrength = proximity * proximity * 340 * p.depth * dt;
              const swirlStrength = proximity * 95 * p.depth * dt;
              p.ix += (nx * pushStrength - ny * swirlStrength) * pointerEnergy;
              p.iy += (ny * pushStrength + nx * swirlStrength) * pointerEnergy;
            }
          }

          // Smooth damping on cursor-induced impulse
          const damping = Math.pow(0.08, dt);
          p.ix *= damping;
          p.iy *= damping;

          p.x += (p.vx + p.ix) * dt;
          p.y += (p.vy + p.iy) * dt;

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;

          drawY = p.y - parallaxOffset;
          if (drawY < -12) drawY += height + 24;
          if (drawY > height + 12) drawY -= height + 24;
        }

        const twinkle = animate
          ? 0.72 + 0.28 * Math.sin(elapsed * p.twinkleSpeed + p.twinklePhase)
          : 0.88;
        const boost = 1 + proximity * 0.75 * pointerEnergy;
        const alpha = Math.min(
          1,
          p.baseAlpha * twinkle * (isLight ? 0.78 : 1) * boost,
        );
        const radius = p.radius * (1 + proximity * 0.42 * pointerEnergy);

        if (p.isFacet) {
          drawCrystalFacet(p.x, drawY, radius, alpha, p.hue, palette, isLight);
        } else {
          const colors = palette[p.hue];

          // Soft crystal aura
          if (radius > 1.05 || proximity > 0.15) {
            ctx.fillStyle = `rgba(${colors.halo}, ${(alpha * (isLight ? 0.22 : 0.3)).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, drawY, radius * (2.5 + proximity * 1.1), 0, Math.PI * 2);
            ctx.fill();
          }

          // Crisp crystal core
          ctx.fillStyle = `rgba(${colors.core}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, drawY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (animate) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerActive = true;
      pointerTargetX = e.clientX;
      pointerTargetY = e.clientY;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
      if (reducedMotionQuery.matches) {
        renderFrame(performance.now());
      }
    };

    const handleMotionChange = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = performance.now();
      renderFrame(lastTime);
    };

    resize();
    renderFrame(lastTime);

    window.addEventListener('resize', resize, {passive: true});
    window.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    window.addEventListener('blur', handlePointerLeave);
    document.addEventListener('mouseleave', handlePointerLeave);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('mouseleave', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
