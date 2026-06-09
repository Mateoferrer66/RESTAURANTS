import { useEffect, useRef } from 'react';

export default function Background3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    let mouse = { x: -1000, y: -1000 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 1000;
        this.baseSize = Math.random() * 2 + 0.5;
        this.speed = Math.random() * 0.3 + 0.1;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.hue = Math.random() > 0.7 ? 36 : Math.random() > 0.5 ? 220 : 0;
        this.saturation = this.hue === 0 ? 0 : Math.random() * 40 + 60;
        this.lightness = this.hue === 0 ? Math.random() * 30 + 60 : Math.random() * 20 + 50;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
        this.pulseOffset = Math.random() * Math.PI * 2;
      }

      update(time) {
        this.x += this.vx;
        this.y += this.vy;
        this.z -= this.speed;

        // Mouse interaction
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          this.x += (dx / dist) * force * 2;
          this.y += (dy / dist) * force * 2;
        }

        // Pulse
        const pulse = Math.sin(time * this.pulseSpeed + this.pulseOffset) * 0.3 + 0.7;
        this.currentOpacity = this.opacity * pulse;
        this.currentSize = this.baseSize * (1000 / (this.z + 500));

        if (this.z <= 0 || this.x < -50 || this.x > canvas.width + 50 || this.y < -50 || this.y > canvas.height + 50) {
          this.reset();
          this.z = 1000;
        }
      }

      draw(ctx) {
        const projectedX = (this.x - canvas.width / 2) * (1000 / (this.z + 500)) + canvas.width / 2;
        const projectedY = (this.y - canvas.height / 2) * (1000 / (this.z + 500)) + canvas.height / 2;

        ctx.beginPath();
        ctx.arc(projectedX, projectedY, this.currentSize, 0, Math.PI * 2);

        if (this.hue === 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${this.currentOpacity * 0.3})`;
        } else {
          ctx.fillStyle = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${this.currentOpacity})`;
        }
        ctx.fill();

        // Glow
        if (this.currentSize > 1.5) {
          ctx.beginPath();
          ctx.arc(projectedX, projectedY, this.currentSize * 3, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${this.hue || 36}, ${this.saturation || 80}%, ${this.lightness || 50}%, ${this.currentOpacity * 0.08})`;
          ctx.fill();
        }
      }
    }

    // Create particles
    const particleCount = Math.min(Math.floor(canvas.width * canvas.height / 8000), 200);
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Connection lines
    function drawConnections(ctx, particles) {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const opacity = (1 - dist / 120) * 0.08;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(245, 166, 35, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    let time = 0;
    function animate() {
      time++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle radial gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width * 0.7
      );
      gradient.addColorStop(0, 'rgba(25, 15, 5, 0.05)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update(time);
        p.draw(ctx);
      });

      drawConnections(ctx, particles);

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-3d-canvas" />;
}
