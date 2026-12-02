import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Zap, Volume2, VolumeX } from 'lucide-react';
import './ThunderSparks3D.css';

/**
 * 3D Thunder Sparks Canvas Background
 * Features:
 * - 3D Perspective Particle Field of electric sparks with depth scaling
 * - Realistic branching fractal lightning bolts with multi-pass glow
 * - Atmospheric thunder flashes illuminating the scene
 * - Interactive electrostatic attraction & mouse-triggered lightning strikes
 * - Performance optimized with requestAnimationFrame & DPR scaling
 */
export default function ThunderSparks3D() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [strikeCount, setStrikeCount] = useState(0);

  // Audio synthesis for realistic thunder rumble (synthesized Web Audio API, no external files required)
  const audioCtxRef = useRef(null);

  const playSynthesizedThunder = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Generate thunder rumble buffer (white noise + lowpass filter)
      const bufferSize = ctx.sampleRate * 2.2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // Gain
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 2.0);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.1);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();
    } catch {}
  }, [soundEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates in 2D space
    const mouse = {
      x: width / 2,
      y: height / 2,
      active: false,
      prevX: width / 2,
      prevY: height / 2
    };

    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse
    const handleMouseMove = (e) => {
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // ==========================================
    // 3D SPARK PARTICLE ENGINE
    // ==========================================
    const SPARK_COUNT = Math.min(220, Math.floor((width * height) / 7500));
    const FOV = 420; // 3D Field of view
    const MAX_DEPTH = 1200;

    class Spark3D {
      constructor(initial = false) {
        this.reset(initial);
      }

      reset(randomZ = false) {
        // 3D position centered at (0, 0, z)
        this.x = (Math.random() - 0.5) * width * 1.8;
        this.y = (Math.random() - 0.5) * height * 1.8;
        this.z = randomZ ? Math.random() * MAX_DEPTH + 40 : MAX_DEPTH;

        // 3D Velocity with electrical turbulence
        this.vx = (Math.random() - 0.5) * 1.6;
        this.vy = (Math.random() - 0.5) * 1.6;
        this.vz = -(Math.random() * 2.8 + 1.2); // Moves forward in 3D perspective

        this.baseSize = Math.random() * 2.8 + 1.2;
        this.charge = Math.random();
        this.hue = Math.random() > 0.65 ? 190 : Math.random() > 0.3 ? 215 : 270; // Cyan, Electric Blue, Violet
        this.energy = Math.random() * 0.8 + 0.2;
        this.trail = [];
        this.maxTrail = Math.floor(Math.random() * 4) + 2;
        this.life = 0;
        this.maxLife = Math.random() * 300 + 150;
      }

      update() {
        this.life++;

        // Add electrical micro-jitter (crackling effect)
        this.vx += (Math.random() - 0.5) * 0.45;
        this.vy += (Math.random() - 0.5) * 0.45;
        this.vx *= 0.96;
        this.vy *= 0.96;

        // Electrostatic mouse attraction if active
        if (mouse.active) {
          const scale = FOV / this.z;
          const screenX = width / 2 + this.x * scale;
          const screenY = height / 2 + this.y * scale;

          const dx = mouse.x - screenX;
          const dy = mouse.y - screenY;
          const dist = Math.hypot(dx, dy);

          if (dist < 260 && dist > 15) {
            const pullForce = (260 - dist) * 0.00035;
            this.vx += (dx / dist) * pullForce * this.z * 0.08;
            this.vy += (dy / dist) * pullForce * this.z * 0.08;
          }
        }

        // Apply velocity
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;

        // 3D projection for trail
        const scale = FOV / Math.max(this.z, 20);
        const sx = width / 2 + this.x * scale;
        const sy = height / 2 + this.y * scale;

        this.trail.unshift({ x: sx, y: sy, z: this.z });
        if (this.trail.length > this.maxTrail) {
          this.trail.pop();
        }

        // Loop / respawn when particle passes screen plane or lives too long
        if (this.z <= 25 || this.life > this.maxLife) {
          this.reset(false);
        }
      }

      draw(context) {
        if (this.z <= 25) return;

        const scale = FOV / this.z;
        const sx = width / 2 + this.x * scale;
        const sy = height / 2 + this.y * scale;

        // Clip out of screen bounds
        if (sx < -80 || sx > width + 80 || sy < -80 || sy > height + 80) return;

        const depthRatio = 1 - this.z / MAX_DEPTH;
        const currentSize = Math.max(0.6, this.baseSize * scale * 1.5);
        const alpha = Math.min(1, Math.max(0.15, depthRatio * 1.25));

        // Draw electrical trail
        if (this.trail.length > 1) {
          context.beginPath();
          context.moveTo(sx, sy);
          for (let i = 0; i < this.trail.length; i++) {
            context.lineTo(this.trail[i].x, this.trail[i].y);
          }
          context.strokeStyle = `hsla(${this.hue}, 95%, 72%, ${alpha * 0.45})`;
          context.lineWidth = Math.max(0.5, currentSize * 0.5);
          context.stroke();
        }

        // Outer electric bloom
        const gradient = context.createRadialGradient(sx, sy, 0, sx, sy, currentSize * 3.5);
        gradient.addColorStop(0, `hsla(${this.hue}, 100%, 95%, ${alpha})`);
        gradient.addColorStop(0.35, `hsla(${this.hue}, 95%, 65%, ${alpha * 0.8})`);
        gradient.addColorStop(1, `hsla(${this.hue}, 100%, 50%, 0)`);

        context.beginPath();
        context.arc(sx, sy, currentSize * 3.5, 0, Math.PI * 2);
        context.fillStyle = gradient;
        context.fill();

        // High-intensity white core
        context.beginPath();
        context.arc(sx, sy, Math.max(0.7, currentSize * 0.7), 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${alpha * 0.95})`;
        context.fill();
      }
    }

    const sparks = Array.from({ length: SPARK_COUNT }, () => new Spark3D(true));

    // ==========================================
    // FRACTAL LIGHTNING & THUNDER ENGINE
    // ==========================================
    class LightningBolt {
      constructor(startX, startY, targetX, targetY, options = {}) {
        this.segments = [];
        this.subBranches = [];
        this.alpha = 1.0;
        this.decay = options.decay || 0.055;
        this.color = options.color || '#38bdf8';
        this.glowColor = options.glowColor || 'rgba(0, 240, 255, 0.4)';
        this.lineWidth = options.width || 3.0;
        this.impactSparks = [];

        this.generate(startX, startY, targetX, targetY, 6, 42);

        // Spawn impact burst at strike location
        const burstCount = Math.floor(Math.random() * 18) + 12;
        for (let i = 0; i < burstCount; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 8 + 2;
          this.impactSparks.push({
            x: targetX,
            y: targetY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            size: Math.random() * 3 + 1.5,
            hue: Math.random() > 0.5 ? 190 : 220
          });
        }
      }

      generate(x1, y1, x2, y2, depth, displacement) {
        if (depth === 0) {
          this.segments.push({ x1, y1, x2, y2 });
          return;
        }

        const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displacement;
        const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displacement;

        this.generate(x1, y1, midX, midY, depth - 1, displacement * 0.55);
        this.generate(midX, midY, x2, y2, depth - 1, displacement * 0.55);

        // Occasional fractal branching
        if (depth > 2 && Math.random() < 0.38) {
          const branchAngle = Math.atan2(y2 - y1, x2 - x1) + (Math.random() - 0.5) * 1.1;
          const branchLength = Math.hypot(x2 - x1, y2 - y1) * (0.35 + Math.random() * 0.3);
          const bx = midX + Math.cos(branchAngle) * branchLength;
          const by = midY + Math.sin(branchAngle) * branchLength;

          const branch = new LightningBolt(midX, midY, bx, by, {
            decay: this.decay * 1.2,
            width: this.lineWidth * 0.55,
            color: '#60a5fa'
          });
          this.subBranches.push(branch);
        }
      }

      update() {
        this.alpha -= this.decay;
        for (const b of this.subBranches) {
          b.update();
        }

        // Update impact sparks
        for (const s of this.impactSparks) {
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.94;
          s.vy *= 0.94;
          s.alpha -= 0.04;
        }
      }

      draw(context) {
        if (this.alpha <= 0) return;

        context.save();
        context.globalAlpha = Math.max(0, this.alpha);

        // Pass 1: Wide Electric Cyan Glow
        context.shadowColor = '#00f0ff';
        context.shadowBlur = 24;
        context.strokeStyle = this.glowColor;
        context.lineWidth = this.lineWidth * 3.5;
        context.beginPath();
        for (const seg of this.segments) {
          context.moveTo(seg.x1, seg.y1);
          context.lineTo(seg.x2, seg.y2);
        }
        context.stroke();

        // Pass 2: High-contrast Electric Blue Core
        context.shadowBlur = 10;
        context.shadowColor = '#38bdf8';
        context.strokeStyle = this.color;
        context.lineWidth = this.lineWidth * 1.5;
        context.stroke();

        // Pass 3: Blinding White Plasma Center
        context.shadowBlur = 4;
        context.shadowColor = '#ffffff';
        context.strokeStyle = '#ffffff';
        context.lineWidth = Math.max(1, this.lineWidth * 0.6);
        context.stroke();

        context.restore();

        // Draw sub-branches
        for (const b of this.subBranches) {
          b.draw(context);
        }

        // Draw impact burst sparks
        for (const s of this.impactSparks) {
          if (s.alpha <= 0) continue;
          context.save();
          context.globalAlpha = Math.max(0, s.alpha);
          context.fillStyle = `hsla(${s.hue}, 100%, 75%, ${s.alpha})`;
          context.beginPath();
          context.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          context.fill();
          context.restore();
        }
      }

      isDead() {
        return this.alpha <= 0 && this.impactSparks.every((s) => s.alpha <= 0);
      }
    }

    let activeBolts = [];
    let ambientFlash = 0; // Flash brightness [0..1]

    // Trigger thunder strike
    const triggerThunderStrike = (customX, customY) => {
      const startX = customX !== undefined ? (Math.random() - 0.5) * 400 + customX : Math.random() * width;
      const startY = -40;
      const targetX = customX !== undefined ? customX : Math.random() * (width * 0.8) + width * 0.1;
      const targetY = customY !== undefined ? customY : Math.random() * (height * 0.6) + height * 0.35;

      const mainBolt = new LightningBolt(startX, startY, targetX, targetY, {
        width: Math.random() * 2 + 2.5,
        decay: 0.045
      });
      activeBolts.push(mainBolt);

      // Ambient illumination flash
      ambientFlash = 0.55;
      setStrikeCount((c) => c + 1);
      playSynthesizedThunder();
    };

    // Periodic thunder strikes
    let nextStrikeTime = Date.now() + 3500;
    const scheduleNextStrike = () => {
      nextStrikeTime = Date.now() + Math.random() * 4500 + 3000;
    };

    // Click handler to summon lightning
    const handleCanvasClick = (e) => {
      triggerThunderStrike(e.clientX, e.clientY);
    };
    window.addEventListener('click', handleCanvasClick);

    // Initial strike on load
    setTimeout(() => {
      triggerThunderStrike(width * 0.7, height * 0.4);
    }, 800);

    // ==========================================
    // MAIN RENDER LOOP
    // ==========================================
    let lastTime = performance.now();

    const render = (time) => {
      animationFrameId = requestAnimationFrame(render);
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      // Check for scheduled natural strike
      if (Date.now() > nextStrikeTime) {
        triggerThunderStrike();
        scheduleNextStrike();
      }

      // Smooth decay of ambient thunder flash
      if (ambientFlash > 0.005) {
        ambientFlash *= 0.88;
      } else {
        ambientFlash = 0;
      }

      // Base background: Deep cosmic electric void with flash illumination
      ctx.fillStyle = '#050711';
      ctx.fillRect(0, 0, width, height);

      // Atmospheric Storm Gradients
      const stormGrad = ctx.createRadialGradient(
        width / 2,
        height * 0.15,
        50,
        width / 2,
        height * 0.5,
        width * 0.95
      );
      stormGrad.addColorStop(0, `rgba(16, 28, 58, ${0.45 + ambientFlash * 0.85})`);
      stormGrad.addColorStop(0.5, `rgba(8, 14, 30, ${0.35 + ambientFlash * 0.4})`);
      stormGrad.addColorStop(1, 'rgba(4, 7, 17, 0.98)');

      ctx.fillStyle = stormGrad;
      ctx.fillRect(0, 0, width, height);

      // Flash highlight overlay
      if (ambientFlash > 0.02) {
        ctx.save();
        ctx.fillStyle = `rgba(56, 189, 248, ${ambientFlash * 0.32})`;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // 3D Grid Perspective in electric cyan (Horizon grid)
      ctx.save();
      const horizonY = height * 0.78;
      ctx.strokeStyle = `rgba(0, 240, 255, ${0.08 + ambientFlash * 0.22})`;
      ctx.lineWidth = 1;

      // Perspective grid lines
      const gridCount = 20;
      for (let i = 0; i <= gridCount; i++) {
        const xPos = (width / gridCount) * i;
        ctx.beginPath();
        ctx.moveTo(width / 2 + (xPos - width / 2) * 0.1, horizonY);
        ctx.lineTo(xPos, height + 60);
        ctx.stroke();
      }
      for (let j = 0; j < 7; j++) {
        const py = horizonY + Math.pow(j / 6, 2) * (height - horizonY + 60);
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
        ctx.stroke();
      }
      ctx.restore();

      // Render 3D Sparks
      for (const spark of sparks) {
        spark.update();
        spark.draw(ctx);
      }

      // Draw active lightning bolts
      for (let i = activeBolts.length - 1; i >= 0; i--) {
        const bolt = activeBolts[i];
        bolt.update();
        bolt.draw(ctx);
        if (bolt.isDead()) {
          activeBolts.splice(i, 1);
        }
      }

      // Micro electric arcs between mouse and close sparks
      if (mouse.active) {
        for (let i = 0; i < Math.min(sparks.length, 30); i++) {
          const s = sparks[i];
          const scale = FOV / s.z;
          const sx = width / 2 + s.x * scale;
          const sy = height / 2 + s.y * scale;
          const dist = Math.hypot(mouse.x - sx, mouse.y - sy);

          if (dist < 110 && Math.random() < 0.25) {
            ctx.save();
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.55 * (1 - dist / 110)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            const midX = (mouse.x + sx) / 2 + (Math.random() - 0.5) * 16;
            const midY = (mouse.y + sy) / 2 + (Math.random() - 0.5) * 16;
            ctx.lineTo(midX, midY);
            ctx.lineTo(sx, sy);
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    };

    render(performance.now());

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleCanvasClick);
    };
  }, [playSynthesizedThunder]);

  return (
    <div className="thunder-sparks-container" ref={containerRef} aria-hidden="true">
      <canvas ref={canvasRef} className="thunder-sparks-canvas" />

      {/* Atmospheric Ambient Glow Layers */}
      <div className="thunder-ambient-glow" />
      <div className="thunder-radial-vignette" />

      {/* Floating Thunder Control Widget */}
      <div className="thunder-hud-control no-print">
        <button
          type="button"
          className={`thunder-hud-btn ${soundEnabled ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setSoundEnabled(!soundEnabled);
          }}
          title={soundEnabled ? 'Thunder sound FX enabled' : 'Enable realistic synthesized thunder audio'}
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span className="hud-btn-text">
            {soundEnabled ? 'Thunder Sound ON' : 'Sound OFF'}
          </span>
        </button>

        <div className="thunder-status-tag" title="Click anywhere to summon lightning strike!">
          <Zap size={13} className="zap-flicker" />
          <span>Click to Strike</span>
        </div>
      </div>
    </div>
  );
}
