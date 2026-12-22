"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    const mouse = { x: -9999, y: -9999 };
    
    let W, H, particles = [];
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

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(random) {
        this.x = random ? Math.random() * W : (Math.random() < 0.5 ? -5 : W + 5);
        this.y = random ? Math.random() * H : Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.r = Math.random() * 1.4 + 0.8;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      }

      move() {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < MOUSE_PUSH && dist > 0) {
          const force = (MOUSE_PUSH - dist) / MOUSE_PUSH * 0.85;
          this.vx += (dx / dist) * force;
          this.vy += (dy / dist) * force;
        }
        
        this.vx *= 0.99;
        this.vy *= 0.99;
        
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > 1.6) {
          this.vx = (this.vx / speed) * 1.6;
          this.vy = (this.vy / speed) * 1.6;
        }
        
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < -10) this.x = W + 10;
        if (this.x > W + 10) this.x = -10;
        if (this.y < -10) this.y = H + 10;
        if (this.y > H + 10) this.y = -10;
      }

      draw() {
        const isLight = document.body.classList.contains("light");
        const c = isLight ? "rgba(0,122,204," : this.color;
        
        ctx.fillStyle = c + (this.opacity * (isLight ? 0.6 : 1)) + ")";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function connect() {
      const isLight = document.body.classList.contains("light");
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * (isLight ? 0.3 : 0.55);
            ctx.strokeStyle = isLight
              ? `rgba(0,122,204,${alpha})`
              : `rgba(0,245,255,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.move();
        p.draw();
      });
      connect();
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
