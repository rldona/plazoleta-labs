"use client";

import { useEffect, useRef } from "react";

export function Firma({ nombre }: { nombre: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const texto = canvas?.previousElementSibling;
    const caja = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !(texto instanceof HTMLElement) || !caja || !ctx) return;

    const reducir = matchMedia("(prefers-reduced-motion: reduce)");
    const puntos: { x: number; y: number; ox: number; oy: number; vx: number; vy: number }[] = [];
    let frame = 0;
    let anterior = 0;
    let rx = Infinity;
    let ry = Infinity;
    let tinta = "";
    let naranja = "";

    // Muestrear la tipografía en la misma retícula alterna de 13 px que usa .firma.
    const preparar = () => {
      const estilo = getComputedStyle(texto);
      const w = texto.clientWidth;
      const h = texto.clientHeight;
      if (!w || !h) return;
      canvas.width = w;
      canvas.height = h;
      ctx.font = estilo.fontWeight + " " + estilo.fontSize + " " + estilo.fontFamily;
      ctx.letterSpacing = estilo.letterSpacing;
      const base = texto.firstElementChild!.getBoundingClientRect().top - texto.getBoundingClientRect().top;
      ctx.fillText(nombre, 0, base);
      const mascara = ctx.getImageData(0, 0, w, h).data;
      for (let y = 0; y < h; y += 6.5) {
        for (let x = y % 13; x < w; x += 13) {
          if (mascara[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 128)
            puntos.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
        }
      }
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      tinta = estilo.getPropertyValue("--punto").trim();
      naranja = estilo.getPropertyValue("--naranja").trim();
    };

    const reposo = () => {
      cancelAnimationFrame(frame);
      frame = anterior = 0;
      rx = ry = Infinity;
      puntos.length = 0;
      canvas.width = 0;
      texto.style.opacity = "";
    };

    const pintar = (ahora: number) => {
      frame = 0;
      const pasos = anterior ? Math.min(4, Math.floor((ahora - anterior) / 16.67)) : 1;
      if (!pasos) {
        frame = requestAnimationFrame(pintar);
        return;
      }
      anterior = anterior && pasos < 4 ? anterior + pasos * 16.67 : ahora;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let movimiento = false;
      for (const p of puntos) {
        // Misma repulsión, muelle y amortiguación que en HeroPlaza.
        for (let i = 0; i < pasos; i++) {
          const dx = p.x - rx;
          const dy = p.y - ry;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            const fuerza = (1 - d / 130) * 6 / (d || 1);
            p.vx += dx * fuerza;
            p.vy += dy * fuerza;
          }
          p.vx = (p.vx + (p.ox - p.x) * 0.06) * 0.82;
          p.vy = (p.vy + (p.oy - p.y) * 0.06) * 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }
        const velocidad = Math.sqrt(p.vx ** 2 + p.vy ** 2);
        if (velocidad > 0.02 || (rx === Infinity && Math.abs(p.x - p.ox) + Math.abs(p.y - p.oy) > 0.3))
          movimiento = true;
        ctx.fillStyle = velocidad > 0.9 ? naranja : tinta;
        ctx.globalAlpha = velocidad > 0.9 ? 1 : 0.35;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.45 + Math.min(velocidad / 6, 1) * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      texto.style.opacity = "0";
      if (movimiento) frame = requestAnimationFrame(pintar);
      else if (rx === Infinity) reposo();
      else anterior = 0;
    };

    const mover = (e: PointerEvent) => {
      if (reducir.matches || e.pointerType === "touch") return;
      if (!puntos.length) preparar();
      if (!puntos.length) return;
      const rect = canvas.getBoundingClientRect();
      rx = e.clientX - rect.left;
      ry = e.clientY - rect.top;
      if (!frame) frame = requestAnimationFrame(pintar);
    };
    const salir = () => {
      rx = ry = Infinity;
      if (puntos.length && !frame) frame = requestAnimationFrame(pintar);
    };
    const medida = new ResizeObserver(reposo);
    medida.observe(texto);
    caja.addEventListener("pointermove", mover);
    caja.addEventListener("pointerleave", salir);
    caja.addEventListener("pointercancel", salir);
    window.addEventListener("blur", salir);
    reducir.addEventListener("change", reposo);
    return () => {
      reposo();
      medida.disconnect();
      caja.removeEventListener("pointermove", mover);
      caja.removeEventListener("pointerleave", salir);
      caja.removeEventListener("pointercancel", salir);
      window.removeEventListener("blur", salir);
      reducir.removeEventListener("change", reposo);
    };
  }, [nombre]);

  return (
    <div className="relative -mb-[0.2em] select-none text-[clamp(5rem,22.5vw,24rem)] leading-[0.8]">
      <p className="firma display whitespace-nowrap"><span className="inline-block" />{nombre}</p>
      <canvas ref={ref} width={0} height={0} className="pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
