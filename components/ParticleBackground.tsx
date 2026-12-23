"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  color: string;
}

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    const mouse = { x: -9999, y: -9999 };
    
    let W, H, particles: Particle[] = [];
    const PARTICLE_COUNT = 110;
    const LINK_DIST = 140;
    const MOUSE_PUSH = 110;
    
    const COLORS = ["rgba(0,245,255,", "rgba(255,0,200,", "rgba(13,255,122,"];
    
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    
    window.addEventListener("resize", resize);
    resize();
    
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    
    function createParticle(random: boolean = false) {
      return {
        x: random ? Math.random() * W : (Math.random() < 0.5 ? -5 : W + 5),
        y: random ? Math.random() * H : Math.random() * H,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.4 + 0.8,
        opacity: Math.random() * 0.5 + 0.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    }
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle(true));
    }
    
    function moveParticles() {
      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < MOUSE_PUSH && dist > 0) {
          const force = (MOUSE_PUSH - dist) / MOUSE_PUSH * 0.85;
          particle.vx += (dx / dist) * force;
          particle.vy += (dy / dist) * force;
        }
        
        particle.vx *= 0.99;
        particle.vy *= 0.99;
        
        const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
        if (speed > 1.6) {
          particle.vx = (particle.vx / speed) * 1.6;
          particle.vy = (particle.vy / speed) * 1.6;
        }
        
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        if (particle.x < -10) particle.x = W + 10;
        if (particle.x > W + 10) particle.x = -10;
        if (particle.y < -10) particle.y = H + 10;
        if (particle.y > H + 10) particle.y = -10;
      }
    }
    
    function drawParticles() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(particle => {
        ctx.fillStyle = particle.color + (particle.opacity * 0.6) + ")";
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    
    function connectParticles() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.55;
            ctx.strokeStyle = "rgba(0,245,255," + alpha + ")";
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }
    
    function animate() {
      ctx.clearRect(0, 0, W, H);
      moveParticles();
      drawParticles();
      connectParticles();
      animationFrameId = requestAnimationFrame(animate);
    }
    
    animate();
    
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  return <canvas ref={canvasRef} id="ai-bg" />;
}