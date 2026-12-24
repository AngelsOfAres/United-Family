import { useEffect, useRef, useState } from 'react';

type Star = {
  x: number;
  y: number;
  depth: number;
  size: number;
  phase: number;
  speed: number;
  color: string;
  bright: boolean;
};

type Meteor = {
  x: number;
  y: number;
  start: number;
  duration: number;
  angle: number;
  length: number;
};

const STAR_COUNT = 340;

function buildStars(): Star[] {
  const colors = ['255,226,168', '215,232,255', '140,225,255', '204,182,255'];

  return Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    depth: Math.random(),
    size: 0.4 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2,
    speed: 0.5 + Math.random() * 1.4,
    color: colors[Math.floor(Math.random() * colors.length)],
    bright: Math.random() < 0.1,
  }));
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduced(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = sceneRef.current;
    if (!canvas || !scene) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const stars = buildStars();
    const meteors: Meteor[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let previousTime = 0;
    let nextMeteor = 4;

    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const onResize = () => {
      resize();
      if (reduced) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    };

    const onMove = (event: PointerEvent) => {
      pointer.current.targetX = event.clientX / window.innerWidth - 0.5;
      pointer.current.targetY = event.clientY / window.innerHeight - 0.5;
      if (reduced) {
        pointer.current.x = pointer.current.targetX;
        pointer.current.y = pointer.current.targetY;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    };

    const draw = (time: number) => {
      if (reduced && previousTime && time - previousTime < 1000 / 24) {
        frame = requestAnimationFrame(draw);
        return;
      }

      const elapsed = time / 1000;
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;

      if (reduced) {
        pointer.current.x = pointer.current.targetX;
        pointer.current.y = pointer.current.targetY;
      } else {
        pointer.current.x += (pointer.current.targetX - pointer.current.x) * 0.035;
        pointer.current.y += (pointer.current.targetY - pointer.current.y) * 0.035;
      }

      scene.style.setProperty('--parallax-x-far', `${pointer.current.x * 18}px`);
      scene.style.setProperty('--parallax-y-far', `${pointer.current.y * 14}px`);
      scene.style.setProperty('--parallax-x-mid', `${pointer.current.x * 36}px`);
      scene.style.setProperty('--parallax-y-mid', `${pointer.current.y * 28}px`);
      scene.style.setProperty('--parallax-x-near', `${pointer.current.x * 58}px`);
      scene.style.setProperty('--parallax-y-near', `${pointer.current.y * 44}px`);
      scene.style.setProperty('--camera-tilt-x', `${pointer.current.x * 8}deg`);
      scene.style.setProperty('--camera-tilt-y', `${pointer.current.y * -6}deg`);

      context.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const focalLength = Math.min(width, height) * 0.82;
      const tiltX = pointer.current.y * 0.12;
      const tiltY = pointer.current.x * 0.16;
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosY = Math.cos(tiltY);
      const sinY = Math.sin(tiltY);

      for (const star of stars) {
        star.depth -= delta * (reduced ? 0.07 : 0.1 + star.speed * 0.018);
        if (star.depth < 0.03) {
          star.depth = 1;
          star.x = Math.random() * 2 - 1;
          star.y = Math.random() * 2 - 1;
        }

        const worldX = star.x * width * 0.68;
        const worldY = star.y * height * 0.68;
        const worldZ = star.depth * focalLength * 1.25;
        const rotatedX = worldX * cosY - worldZ * sinY;
        const rotatedZ = worldX * sinY + worldZ * cosY;
        const rotatedY = worldY * cosX - rotatedZ * sinX;
        const depth = worldY * sinX + rotatedZ * cosX;
        const perspective = focalLength / (focalLength + depth);
        const x = centerX + (rotatedX - pointer.current.x * 70) * perspective;
        const y = centerY + (rotatedY - pointer.current.y * 54) * perspective;

        if (x < -30 || x > width + 30 || y < -30 || y > height + 30) continue;

        const twinkle = reduced ? 0.8 : 0.66 + Math.sin(elapsed * star.speed + star.phase) * 0.34;
        const alpha = twinkle * (star.bright ? 0.95 : 0.68);
        const size = star.size * perspective * (star.bright ? 1.6 : 1);

        if (star.depth < 0.3) {
          const trailLength = (0.3 - star.depth) * 0.3;
          const trailX = centerX + (x - centerX) * (1 - trailLength);
          const trailY = centerY + (y - centerY) * (1 - trailLength);
          const trail = context.createLinearGradient(trailX, trailY, x, y);
          trail.addColorStop(0, `rgba(${star.color},0)`);
          trail.addColorStop(1, `rgba(${star.color},${alpha * (reduced ? 0.12 : 0.3)})`);
          context.beginPath();
          context.strokeStyle = trail;
          context.lineWidth = Math.max(0.5, size * 0.7);
          context.moveTo(trailX, trailY);
          context.lineTo(x, y);
          context.stroke();
        }

        context.beginPath();
        context.fillStyle = `rgba(${star.color},${alpha})`;
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fill();

        if (star.bright) {
          const haloSize = size * 5;
          const halo = context.createRadialGradient(x, y, 0, x, y, haloSize);
          halo.addColorStop(0, `rgba(${star.color},${alpha * 0.32})`);
          halo.addColorStop(1, `rgba(${star.color},0)`);
          context.fillStyle = halo;
          context.fillRect(x - haloSize, y - haloSize, haloSize * 2, haloSize * 2);

          if (twinkle > 0.9) {
            context.strokeStyle = `rgba(${star.color},${alpha * 0.44})`;
            context.lineWidth = 0.7;
            context.beginPath();
            context.moveTo(x - size * 3, y);
            context.lineTo(x + size * 3, y);
            context.moveTo(x, y - size * 3);
            context.lineTo(x, y + size * 3);
            context.stroke();
          }
        }
      }

      if (!reduced && elapsed >= nextMeteor) {
        meteors.push({
          x: Math.random() * width * 0.72 + width * 0.14,
          y: Math.random() * height * 0.38,
          start: elapsed,
          duration: 1.15,
          angle: 0.62,
          length: Math.min(width, height) * 0.12,
        });
        nextMeteor = elapsed + 6 + Math.random() * 7;
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const meteor = meteors[i];
        const progress = (elapsed - meteor.start) / meteor.duration;
        if (progress >= 1) {
          meteors.splice(i, 1);
          continue;
        }

        const distance = Math.min(width, height) * 0.9 * progress;
        const headX = meteor.x + Math.cos(meteor.angle) * distance;
        const headY = meteor.y + Math.sin(meteor.angle) * distance;
        const tailX = headX - Math.cos(meteor.angle) * meteor.length;
        const tailY = headY - Math.sin(meteor.angle) * meteor.length;
        const gradient = context.createLinearGradient(tailX, tailY, headX, headY);
        const alpha = Math.sin(progress * Math.PI);
        gradient.addColorStop(0, 'rgba(142,220,255,0)');
        gradient.addColorStop(0.72, `rgba(196,225,255,${alpha * 0.24})`);
        gradient.addColorStop(1, `rgba(255,240,209,${alpha})`);
        context.beginPath();
        context.strokeStyle = gradient;
        context.lineWidth = 2;
        context.moveTo(tailX, tailY);
        context.lineTo(headX, headY);
        context.stroke();
      }

      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduced]);

  return (
    <div ref={sceneRef} aria-hidden className="space-background pointer-events-none fixed inset-0">
      <div className="space-depth space-depth--far">
        <div className="cosmic-nebula cosmic-nebula--blue" />
        <div className="cosmic-nebula cosmic-nebula--violet" />
      </div>

      <div className="space-depth space-depth--mid">
        <div className="cosmic-nebula cosmic-nebula--teal" />
        <div className="cosmic-nebula cosmic-nebula--gold" />
        <div className="space-orbit space-orbit--wide" />
        <div className="space-orbit space-orbit--fine" />
      </div>

      <div className="space-depth space-depth--near">
        <div className="space-planet-motion">
          <div className="space-planet">
            <div className="space-planet__ring" />
            <div className="space-planet__body" />
            <div className="space-planet__atmosphere" />
          </div>
        </div>
        <div className="space-glow space-glow--left" />
        <div className="space-glow space-glow--bottom" />
      </div>

      <canvas ref={canvasRef} className="space-stars absolute inset-0" />
      <div className="space-vignette absolute inset-0" />
    </div>
  );
}
