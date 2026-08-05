import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 3D Particles with Depth Projection
    class Particle3D {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = (Math.random() - 0.5) * canvas.width * 1.5;
        this.y = (Math.random() - 0.5) * canvas.height * 1.5;
        this.z = Math.random() * 800 + 200; // 3D Depth z-axis
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.vz = (Math.random() - 0.5) * 0.2;
        this.radius = Math.random() * 1.8 + 0.6;
        this.baseAlpha = Math.random() * 0.4 + 0.1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;

        // Reset if out of 3D bounds
        if (Math.abs(this.x) > canvas.width || Math.abs(this.y) > canvas.height || this.z < 50 || this.z > 1200) {
          this.reset();
        }
      }

      project(fov, cx, cy) {
        const scale = fov / (fov + this.z);
        return {
          px: this.x * scale + cx,
          py: this.y * scale + cy,
          scale: scale,
          alpha: Math.min(1, Math.max(0.05, this.baseAlpha * scale * 1.8))
        };
      }
    }

    // 3D Floating Wireframe Geometric Polyhedron
    class WireframeShape3D {
      constructor(type, initialX, initialY, size) {
        this.x = initialX;
        this.y = initialY;
        this.z = 500;
        this.size = size;
        this.rx = Math.random() * Math.PI * 2;
        this.ry = Math.random() * Math.PI * 2;
        this.rz = Math.random() * Math.PI * 2;
        this.rotSpeedX = (Math.random() - 0.5) * 0.004; // Slow, natural rotation
        this.rotSpeedY = (Math.random() - 0.5) * 0.004;
        this.rotSpeedZ = (Math.random() - 0.5) * 0.002;
        this.driftVx = (Math.random() - 0.5) * 0.2;
        this.driftVy = (Math.random() - 0.5) * 0.2;

        // Vertices for 3D Cube or Octahedron
        if (type === 'cube') {
          const s = size;
          this.vertices = [
            [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
            [-s, -s, s],  [s, -s, s],  [s, s, s],  [-s, s, s]
          ];
          this.edges = [
            [0,1],[1,2],[2,3],[3,0],
            [4,5],[5,6],[6,7],[7,4],
            [0,4],[1,5],[2,6],[3,7]
          ];
        } else {
          // Octahedron
          const s = size * 1.2;
          this.vertices = [
            [0, -s, 0], [s, 0, 0], [0, 0, s], [-s, 0, 0], [0, 0, -s], [0, s, 0]
          ];
          this.edges = [
            [0,1],[0,2],[0,3],[0,4],
            [5,1],[5,2],[5,3],[5,4],
            [1,2],[2,3],[3,4],[4,1]
          ];
        }
      }

      update(cx, cy) {
        this.rx += this.rotSpeedX;
        this.ry += this.rotSpeedY;
        this.rz += this.rotSpeedZ;
        this.x += this.driftVx;
        this.y += this.driftVy;

        if (Math.abs(this.x - cx) > cx * 1.2) this.driftVx *= -1;
        if (Math.abs(this.y - cy) > cy * 1.2) this.driftVy *= -1;
      }

      draw(ctx, fov, cx, cy, mouseOffset) {
        const radX = this.rx + mouseOffset.y * 0.0003;
        const radY = this.ry + mouseOffset.x * 0.0003;
        const radZ = this.rz;

        // 3D Rotation Matrix Calculation
        const cosX = Math.cos(radX), sinX = Math.sin(radX);
        const cosY = Math.cos(radY), sinY = Math.sin(radY);
        const cosZ = Math.cos(radZ), sinZ = Math.sin(radZ);

        const projectedVertices = this.vertices.map(([vx, vy, vz]) => {
          // Rotate Y
          let x1 = vx * cosY - vz * sinY;
          let z1 = vx * sinY + vz * cosY;
          // Rotate X
          let y2 = vy * cosX - z1 * sinX;
          let z2 = vy * sinX + z1 * cosX;
          // Rotate Z
          let x3 = x1 * cosZ - y2 * sinZ;
          let y3 = x1 * sinZ + y2 * cosZ;

          // Apply position offset
          let finalX = x3 + (this.x - cx);
          let finalY = y3 + (this.y - cy);
          let finalZ = z2 + this.z;

          const scale = fov / (fov + finalZ);
          return {
            x: finalX * scale + cx,
            y: finalY * scale + cy
          };
        });

        // Render 3D Wireframe Edges (Faint, natural contrast)
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.12)';
        ctx.lineWidth = 1;
        this.edges.forEach(([i, j]) => {
          ctx.beginPath();
          ctx.moveTo(projectedVertices[i].x, projectedVertices[i].y);
          ctx.lineTo(projectedVertices[j].x, projectedVertices[j].y);
          ctx.stroke();
        });
      }
    }

    const count = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 11000), 80);
    const particles = Array.from({ length: count }, () => new Particle3D());

    // Create subtle 3D shapes positioned gracefully in background
    const shapes = [
      new WireframeShape3D('cube', window.innerWidth * 0.15, window.innerHeight * 0.25, 90),
      new WireframeShape3D('octahedron', window.innerWidth * 0.82, window.innerHeight * 0.65, 100),
      new WireframeShape3D('cube', window.innerWidth * 0.5, window.innerHeight * 0.85, 70)
    ];

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const fov = 400;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const mouseOffset = { x: mouse.x - cx, y: mouse.y - cy };

      // Render 3D Wireframe Graphics
      shapes.forEach((s) => {
        s.update(cx, cy);
        s.draw(ctx, fov, cx, cy, mouseOffset);
      });

      // Render Projected 3D Particles & Connections
      const projected = particles.map((p) => {
        p.update();
        return { particle: p, proj: p.project(fov, cx, cy) };
      });

      // Draw Particles
      projected.forEach(({ particle, proj }) => {
        ctx.beginPath();
        ctx.arc(proj.px, proj.py, Math.max(0.5, particle.radius * proj.scale * 1.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${proj.alpha})`;
        ctx.fill();
      });

      // Faint Constellation Links
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i].proj;
          const p2 = projected[j].proj;
          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            const lineAlpha = (1 - dist / 100) * 0.05 * Math.min(p1.alpha, p2.alpha);
            ctx.strokeStyle = `rgba(59, 130, 246, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none -z-20 w-screen h-screen bg-[#060814]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default ParticleBackground;
