import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function OrbitalCanvas() {
  const canvasRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return undefined;

    const context = canvas.getContext("2d");
    if (!context) return undefined;

    let width = 0;
    let height = 0;
    let points = [];
    let connections = [];
    let radius = 0;
    let frame = null;
    let running = true;
    let inView = true;
    let start = performance.now();
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const random = (seed) => {
      const value = Math.sin(seed * 12.9898) * 43758.5453;
      return value - Math.floor(value);
    };

    const build = () => {
      const bounds = host.getBoundingClientRect();
      width = Math.max(bounds.width, 1);
      height = Math.max(bounds.height, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      radius = Math.min(width, height) * 0.36;
      const count = width < 640 ? 190 : width < 1000 ? 300 : 430;
      points = [];

      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let index = 0; index < count; index += 1) {
        const y = 1 - (index / (count - 1)) * 2;
        const radial = Math.sqrt(1 - y * y);
        const theta = goldenAngle * index;
        points.push({
          x: Math.cos(theta) * radial,
          y,
          z: Math.sin(theta) * radial,
          size: 0.55 + random(index + 2) * 1.1,
          warm: random(index + 7) > 0.87,
        });
      }

      connections = [];
      for (let index = 0; index < points.length; index += 1) {
        for (let step = 1; step <= 7; step += 1) {
          const other = (index * 5 + step * 29) % points.length;
          if (other <= index) continue;
          const a = points[index];
          const b = points[other];
          const dot = a.x * b.x + a.y * b.y + a.z * b.z;
          if (dot > 0.9) {
            connections.push([index, other, dot]);
          }
        }
      }
    };

    const draw = (time) => {
      context.clearRect(0, 0, width, height);

      const centerX = width * 0.52;
      const centerY = height * 0.48;
      const angleY = time * 0.000055 + pointer.x * 0.45;
      const angleX = -0.12 + pointer.y * 0.28;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = new Array(points.length);
      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        const x1 = point.x * cosY - point.z * sinY;
        const z1 = point.x * sinY + point.z * cosY;
        const y2 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;

        const perspective = 2.9 / (3.4 - z2);
        projected[index] = {
          x: centerX + x1 * radius * perspective,
          y: centerY + y2 * radius * perspective,
          z: z2,
          scale: perspective,
          point,
        };
      }

      context.save();
      context.translate(centerX, centerY);
      context.rotate(-0.32 + pointer.x * 0.08);

      context.beginPath();
      context.ellipse(0, 0, radius * 1.42, radius * 0.43, 0, 0, Math.PI * 2);
      context.strokeStyle = "rgba(147, 246, 255, 0.09)";
      context.lineWidth = 0.8;
      context.setLineDash([1, 8]);
      context.stroke();

      context.beginPath();
      context.ellipse(0, 0, radius * 1.08, radius * 0.98, 0.4, 0, Math.PI * 2);
      context.setLineDash([]);
      context.strokeStyle = "rgba(255, 255, 255, 0.045)";
      context.stroke();

      const satellite = time * 0.00018;
      context.beginPath();
      context.arc(
        Math.cos(satellite) * radius * 1.42,
        Math.sin(satellite) * radius * 0.43,
        1.7,
        0,
        Math.PI * 2
      );
      context.fillStyle = "rgba(147, 246, 255, 0.75)";
      context.fill();
      context.restore();

      for (let index = 0; index < connections.length; index += 1) {
        const [aIndex, bIndex, dot] = connections[index];
        const a = projected[aIndex];
        const b = projected[bIndex];
        const depth = (a.z + b.z) / 2;
        const alpha = Math.max(0, 0.018 + depth * 0.028 + (dot - 0.9) * 0.05);

        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.strokeStyle = `rgba(150, 188, 205, ${alpha.toFixed(3)})`;
        context.lineWidth = 0.55;
        context.stroke();
      }

      for (let index = 0; index < projected.length; index += 1) {
        const item = projected[index];
        const depth = (item.z + 1) / 2;
        const alpha = 0.05 + depth * 0.62;
        const size = item.point.size * item.scale;

        context.beginPath();
        context.arc(item.x, item.y, Math.max(size, 0.4), 0, Math.PI * 2);

        if (item.point.warm) {
          context.fillStyle = `rgba(255, 227, 204, ${(alpha * 0.65).toFixed(3)})`;
        } else if (index % 11 === 0) {
          context.fillStyle = `rgba(119, 238, 255, ${alpha.toFixed(3)})`;
        } else {
          context.fillStyle = `rgba(226, 242, 255, ${(alpha * 0.82).toFixed(3)})`;
        }

        context.fill();
      }

      context.beginPath();
      const glow = context.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radius * 0.9
      );
      glow.addColorStop(0, "rgba(66, 200, 230, 0.055)");
      glow.addColorStop(1, "rgba(66, 200, 230, 0)");
      context.fillStyle = glow;
      context.arc(centerX, centerY, radius * 0.9, 0, Math.PI * 2);
      context.fill();
    };

    const loop = (now) => {
      if (!running) return;
      if (inView && !document.hidden) {
        pointer.x += (pointer.targetX - pointer.x) * 0.035;
        pointer.y += (pointer.targetY - pointer.y) * 0.035;
        draw(now - start);
      }
      frame = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (event) => {
      if (event.pointerType === "touch") return;
      const bounds = host.getBoundingClientRect();
      pointer.targetX = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointer.targetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    };

    build();

    if (reduced) {
      draw(6400);
    } else {
      start = performance.now();
      frame = window.requestAnimationFrame(loop);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const resizeObserver = new ResizeObserver(() => {
      build();
      if (reduced) draw(6400);
    });
    resizeObserver.observe(host);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(host);

    return () => {
      running = false;
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="orbital-canvas" aria-hidden="true" />;
}
