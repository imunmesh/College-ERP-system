import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export const Galaxy = ({
  mouseRepulsion = true,
  mouseInteraction = true,
  density = 1.5,
  glowIntensity = 0.5,
  saturation = 0.8,
  hueShift = 240, // Default Indigo/Purple (240 deg)
  transparent = true,
  className,
  style
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let isMouseOver = false;

    // Resize Handler
    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Mouse Listeners
    const handleMouseMove = (e) => {
      if (!mouseInteraction) return;
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      isMouseOver = true;
    };

    const handleMouseLeave = () => {
      isMouseOver = false;
    };

    const parentEl = canvas.parentElement || canvas;
    parentEl.addEventListener('mousemove', handleMouseMove);
    parentEl.addEventListener('mouseleave', handleMouseLeave);

    // Particle Generation
    const baseCount = Math.floor(250 * density);
    const particles = [];

    const arms = 3;
    const maxRadius = Math.max(width, height) * 0.45;

    for (let i = 0; i < baseCount; i++) {
      // Generate particles in spiral arms
      const armIndex = i % arms;
      const armAngle = (armIndex * 2 * Math.PI) / arms;
      const distanceRatio = Math.pow(Math.random(), 1.5);
      const dist = distanceRatio * maxRadius;

      // Spiral offset
      const spiralAngle = armAngle + dist * 0.008;
      const angleVariance = (Math.random() - 0.5) * 0.6;
      const finalAngle = spiralAngle + angleVariance;

      const baseX = Math.cos(finalAngle) * dist;
      const baseY = Math.sin(finalAngle) * dist;

      // Color variation around hueShift
      const hue = (hueShift + (Math.random() - 0.5) * 50 + 360) % 360;
      const sat = Math.min(100, Math.max(0, saturation * 100 + (Math.random() - 0.5) * 20));
      const lightness = 60 + Math.random() * 30;

      particles.push({
        x: baseX,
        y: baseY,
        baseDist: dist,
        angle: finalAngle,
        speed: (0.0005 + Math.random() * 0.001) * (1 - dist / (maxRadius * 1.5)),
        size: Math.random() * 2.2 + 0.6,
        color: `hsl(${hue}, ${sat}%, ${lightness}%)`,
        alpha: Math.random() * 0.7 + 0.3,
        vx: 0,
        vy: 0
      });
    }

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Radial Core Glow
      if (glowIntensity > 0) {
        const glowRadius = Math.min(width, height) * 0.3 * Math.max(0.2, glowIntensity);
        const gradient = ctx.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          glowRadius
        );
        gradient.addColorStop(0, `hsla(${hueShift}, ${saturation * 100}%, 70%, ${0.25 * glowIntensity})`);
        gradient.addColorStop(0.5, `hsla(${hueShift + 20}, ${saturation * 100}%, 50%, ${0.1 * glowIntensity})`);
        gradient.addColorStop(1, 'transparent');

        ctx.save();
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // Draw Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Orbit rotation
        p.angle += p.speed;
        let targetX = centerX + Math.cos(p.angle) * p.baseDist;
        let targetY = centerY + Math.sin(p.angle) * p.baseDist;

        // Mouse Repulsion Physics
        if (mouseRepulsion && isMouseOver) {
          const dx = targetX - mouseX;
          const dy = targetY - mouseY;
          const distToMouse = Math.sqrt(dx * dx + dy * dy);
          const repulsionRadius = 140;

          if (distToMouse < repulsionRadius) {
            const force = (1 - distToMouse / repulsionRadius) * 45;
            const angleToMouse = Math.atan2(dy, dx);
            p.vx += Math.cos(angleToMouse) * force * 0.08;
            p.vy += Math.sin(angleToMouse) * force * 0.08;
          }
        }

        // Apply velocity decay (damping)
        p.vx *= 0.92;
        p.vy *= 0.92;

        const currentX = targetX + p.vx;
        const currentY = targetY + p.vy;

        // Render Particle Dot
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(currentX, currentY, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Extra subtle star glow on larger particles
        if (p.size > 1.8 && glowIntensity > 0.3) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
        }
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      parentEl.removeEventListener('mousemove', handleMouseMove);
      parentEl.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseRepulsion, mouseInteraction, density, glowIntensity, saturation, hueShift]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute inset-0 pointer-events-auto z-0 w-full h-full", className)}
      style={{
        background: transparent ? 'transparent' : 'radial-gradient(ellipse at center, #0f172a 0%, #020617 100%)',
        ...style
      }}
    />
  );
};

export default Galaxy;
