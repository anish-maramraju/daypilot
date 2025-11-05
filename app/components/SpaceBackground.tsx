'use client';

import { useEffect, useRef } from 'react';

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Stars
    const stars: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random(),
      });
    }

    // Planets
    const planets: Array<{
      x: number;
      y: number;
      radius: number;
      color: string;
      secondaryColor?: string;
      type: 'normal' | 'earth';
      vx: number;
      vy: number;
    }> = [
      {
        x: canvas.width * 0.15,
        y: canvas.height * 0.25,
        radius: 35,
        color: '#3B82F6', // Blue
        type: 'normal',
        vx: 0.08,
        vy: 0.04,
      },
      {
        x: canvas.width * 0.85,
        y: canvas.height * 0.65,
        radius: 28,
        color: '#EF4444', // Red
        type: 'normal',
        vx: -0.06,
        vy: 0.05,
      },
      {
        x: canvas.width * 0.5,
        y: canvas.height * 0.12,
        radius: 22,
        color: '#F97316', // Orange
        type: 'normal',
        vx: 0.09,
        vy: -0.03,
      },
      {
        x: canvas.width * 0.7,
        y: canvas.height * 0.4,
        radius: 45,
        color: '#3B82F6', // Blue for Earth
        secondaryColor: '#10B981', // Green for Earth
        type: 'earth',
        vx: 0.05,
        vy: 0.06,
      },
    ];

    // Nebula particles
    const nebula: Array<{
      x: number;
      y: number;
      radius: number;
      color: string;
      vx: number;
      vy: number;
      pulseSpeed: number;
      pulseOffset: number;
    }> = [];

    for (let i = 0; i < 50; i++) {
      nebula.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 80 + 40,
        color: Math.random() > 0.5 ? '#8B5CF6' : '#10B981',
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;

    const animate = () => {
      ctx.fillStyle = '#0A0E1A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 0.01;

      // Draw nebula (supernova effect)
      nebula.forEach((particle) => {
        const pulse = Math.sin(time * particle.pulseSpeed + particle.pulseOffset);
        const opacity = 0.05 + pulse * 0.03;

        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.radius
        );

        gradient.addColorStop(0, particle.color + Math.floor(opacity * 255).toString(16).padStart(2, '0'));
        gradient.addColorStop(1, particle.color + '00');

        ctx.fillStyle = gradient;
        ctx.fillRect(
          particle.x - particle.radius,
          particle.y - particle.radius,
          particle.radius * 2,
          particle.radius * 2
        );

        // Move particles
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around
        if (particle.x < -particle.radius) particle.x = canvas.width + particle.radius;
        if (particle.x > canvas.width + particle.radius) particle.x = -particle.radius;
        if (particle.y < -particle.radius) particle.y = canvas.height + particle.radius;
        if (particle.y > canvas.height + particle.radius) particle.y = -particle.radius;
      });

      // Draw planets
      planets.forEach((planet) => {
        if (planet.type === 'earth') {
          // Draw Earth with blue oceans and green landmasses
          
          // Outer glow (atmosphere)
          const atmosphereGradient = ctx.createRadialGradient(
            planet.x,
            planet.y,
            planet.radius * 0.8,
            planet.x,
            planet.y,
            planet.radius * 1.6
          );
          atmosphereGradient.addColorStop(0, 'rgba(59, 130, 246, 0)');
          atmosphereGradient.addColorStop(0.7, 'rgba(59, 130, 246, 0.15)');
          atmosphereGradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
          
          ctx.fillStyle = atmosphereGradient;
          ctx.beginPath();
          ctx.arc(planet.x, planet.y, planet.radius * 1.6, 0, Math.PI * 2);
          ctx.fill();
          
          // Base ocean (blue)
          const oceanGradient = ctx.createRadialGradient(
            planet.x - planet.radius * 0.3,
            planet.y - planet.radius * 0.3,
            planet.radius * 0.1,
            planet.x,
            planet.y,
            planet.radius
          );
          oceanGradient.addColorStop(0, 'rgba(59, 130, 246, 0.9)');
          oceanGradient.addColorStop(0.6, 'rgba(37, 99, 235, 0.7)');
          oceanGradient.addColorStop(1, 'rgba(29, 78, 216, 0.4)');
          
          ctx.fillStyle = oceanGradient;
          ctx.beginPath();
          ctx.arc(planet.x, planet.y, planet.radius, 0, Math.PI * 2);
          ctx.fill();
          
          // Land masses (green) - create some organic shapes
          ctx.globalAlpha = 0.6;
          ctx.fillStyle = planet.secondaryColor || '#10B981';
          
          // Simple land masses using arcs
          ctx.beginPath();
          ctx.arc(planet.x - planet.radius * 0.3, planet.y - planet.radius * 0.2, planet.radius * 0.4, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.beginPath();
          ctx.arc(planet.x + planet.radius * 0.2, planet.y + planet.radius * 0.3, planet.radius * 0.3, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.beginPath();
          ctx.arc(planet.x - planet.radius * 0.1, planet.y + planet.radius * 0.5, planet.radius * 0.25, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.globalAlpha = 1.0;
          
          // White clouds
          ctx.globalAlpha = 0.3;
          ctx.fillStyle = '#FFFFFF';
          
          const cloudOffset = Math.sin(time * 0.5) * 5;
          ctx.beginPath();
          ctx.arc(planet.x + planet.radius * 0.4 + cloudOffset, planet.y - planet.radius * 0.3, planet.radius * 0.2, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.beginPath();
          ctx.arc(planet.x - planet.radius * 0.5 + cloudOffset, planet.y + planet.radius * 0.1, planet.radius * 0.15, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.globalAlpha = 1.0;
          
        } else {
          // Regular planets with softer, blended appearance
          
          // Soft outer glow for blending
          const outerGlow = ctx.createRadialGradient(
            planet.x,
            planet.y,
            planet.radius * 0.5,
            planet.x,
            planet.y,
            planet.radius * 2
          );
          outerGlow.addColorStop(0, planet.color + '00');
          outerGlow.addColorStop(0.5, planet.color + '15');
          outerGlow.addColorStop(1, planet.color + '00');
          
          ctx.fillStyle = outerGlow;
          ctx.beginPath();
          ctx.arc(planet.x, planet.y, planet.radius * 2, 0, Math.PI * 2);
          ctx.fill();
          
          // Planet body with transparency for blending
          const planetGradient = ctx.createRadialGradient(
            planet.x - planet.radius * 0.3,
            planet.y - planet.radius * 0.3,
            planet.radius * 0.1,
            planet.x,
            planet.y,
            planet.radius
          );
          planetGradient.addColorStop(0, planet.color + 'B3'); // 70% opacity
          planetGradient.addColorStop(0.7, planet.color + '66'); // 40% opacity
          planetGradient.addColorStop(1, planet.color + '1A'); // 10% opacity
          
          ctx.fillStyle = planetGradient;
          ctx.beginPath();
          ctx.arc(planet.x, planet.y, planet.radius, 0, Math.PI * 2);
          ctx.fill();
          
          // Subtle highlight
          const highlight = ctx.createRadialGradient(
            planet.x - planet.radius * 0.4,
            planet.y - planet.radius * 0.4,
            0,
            planet.x - planet.radius * 0.4,
            planet.y - planet.radius * 0.4,
            planet.radius * 0.5
          );
          highlight.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
          highlight.addColorStop(1, 'rgba(255, 255, 255, 0)');
          
          ctx.fillStyle = highlight;
          ctx.beginPath();
          ctx.arc(planet.x, planet.y, planet.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Move planets slowly
        planet.x += planet.vx;
        planet.y += planet.vy;

        // Wrap around
        if (planet.x < -planet.radius * 2) planet.x = canvas.width + planet.radius * 2;
        if (planet.x > canvas.width + planet.radius * 2) planet.x = -planet.radius * 2;
        if (planet.y < -planet.radius * 2) planet.y = canvas.height + planet.radius * 2;
        if (planet.y > canvas.height + planet.radius * 2) planet.y = -planet.radius * 2;
      });

      // Draw stars
      stars.forEach((star) => {
        const pulse = Math.sin(time * 2 + star.x * 0.01) * 0.3 + 0.7;
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * pulse})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Twinkle
        star.opacity = Math.sin(time * 0.5 + star.x * 0.1) * 0.3 + 0.7;

        // Move stars
        star.x += star.vx;
        star.y += star.vy;

        // Wrap around
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ background: '#0A0E1A' }}
    />
  );
}

