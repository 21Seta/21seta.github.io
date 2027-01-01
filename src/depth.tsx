"use client";
import { useEffect } from "react";

const controls = "button:not(:disabled, .chat-launch),a.pill,a.source,nav a";
const clamp = (value: number) => Math.min(1, Math.max(-1, value));

type FloatState = {
  lift: number;
  speed: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  since: number;
  row: boolean;
  small: boolean;
};

// One spring per moving control. A previous control settles independently
// when the pointer travels directly from one project to the next.
export default function Depth() {
  useEffect(() => {
    const enabled = matchMedia("(hover:hover) and (pointer:fine)");
    const moving = new Map<HTMLElement, FloatState>();
    let current: HTMLElement | null = null;
    let held = false;
    let frame = 0,
      last = 0;
    const find = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>(controls) : null;

    function reset(el: HTMLElement) {
      delete el.dataset.lift;
      for (const key of [
        "--up",
        "--across",
        "--tilt-x",
        "--tilt-y",
        "--zoom",
        "--glint",
        "--depth",
      ])
        el.style.removeProperty(key);
      moving.delete(el);
    }
    function animate(time: number) {
      frame = 0;
      const dt = Math.min(1 / 30, (time - last) / 1000 || 1 / 60);
      last = time;
      for (const [el, s] of moving) {
        const over = current === el;
        if (!el.isConnected) {
          reset(el);
          continue;
        }
        const age = (time - s.since) / 1000;
        const target = over && !held ? 1 + Math.sin(age * 3.6) * 0.068 : 0;
        // Substeps keep the rebound consistent on slow and fast displays.
        const steps = Math.max(1, Math.ceil(dt * 160));
        for (let i = 0; i < steps; i++) {
          const force = (target - s.lift) * (held ? 1600 : over ? 535 : 405);
          s.speed +=
            ((force - s.speed * (held ? 67 : over ? 23 : 31)) * dt) / steps;
          s.lift += (s.speed * dt) / steps;
        }
        if (!over && Math.abs(s.lift) < 0.003 && Math.abs(s.speed) < 0.1) {
          reset(el);
          continue;
        }
        const mix = 1 - Math.exp(-15 * dt);
        s.x += (s.targetX - s.x) * mix;
        s.y += (s.targetY - s.y) * mix;
        const h = s.lift;
        const width = s.small ? 2.6 : s.row ? 5 : 5.4;
        const height = s.small ? 4 : s.row ? 6.8 : 8;
        const set = (name: string, value: number, unit = "px") =>
          el.style.setProperty(name, value.toFixed(3) + unit);
        set("--across", h * (width + s.x * (s.small ? 1 : 2.4)));
        set("--up", h * (-height + s.y * (s.small ? 1 : 1.7)));
        set("--depth", Math.max(0, h * height));
        set("--tilt-x", -h * s.y * (s.row ? 2.1 : 10), "deg");
        set("--tilt-y", h * s.x * (s.row ? 0.9 : 7.5), "deg");
        set("--zoom", 1 + h * (s.row ? 0.006 : 0.046), "");
        set("--glint", (s.x + 1) * 50, "%");
      }
      if (moving.size) frame = requestAnimationFrame(animate);
    }
    function start() {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }
    function follow(e: PointerEvent) {
      if (
        !enabled.matches ||
        e.pointerType === "touch" ||
        document.documentElement.dataset.motion !== "on"
      )
        return;
      const el = find(e.target);
      if (el !== current) {
        current = el;
        if (!el) return;
        if (!moving.has(el))
          moving.set(el, {
            lift: 0,
            speed: 0,
            x: 0,
            y: 0,
            targetX: 0,
            targetY: 0,
            since: performance.now(),
            row: el.classList.contains("project-line"),
            small: !el.matches(".project-line,.pill"),
          });
        el.dataset.lift = "true";
        start();
      }
      if (!el) return;
      const s = moving.get(el);
      if (!s) return;
      const box = el.getBoundingClientRect();
      s.targetX = clamp((2 * (e.clientX - box.left)) / box.width - 1);
      s.targetY = clamp((2 * (e.clientY - box.top)) / box.height - 1);
    }
    function down(e: PointerEvent) {
      if (e.pointerType === "touch" || !current || !enabled.matches) return;
      held = true;
      const s = moving.get(current);
      if (s) {
        s.speed = -14;
        s.lift *= 0.38;
      }
    }
    function up() {
      held = false;
      if (current) {
        const s = moving.get(current);
        if (s) {
          s.speed = 7;
          s.since = performance.now();
        }
      }
    }
    function release() {
      current = null;
      held = false;
    }
    function stop() {
      release();
      cancelAnimationFrame(frame);
      frame = 0;
      for (const el of moving.keys()) reset(el);
    }
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    document.addEventListener("pointermove", follow, options);
    document.addEventListener("pointerover", follow, options);
    document.addEventListener("pointerdown", down, options);
    window.addEventListener("pointerup", up, options);
    document.addEventListener("pointerleave", release, options);
    document.addEventListener("pointercancel", release, options);
    window.addEventListener("blur", stop, options);
    window.addEventListener("seta-motion", stop, options);
    document.addEventListener("visibilitychange", stop, options);
    enabled.addEventListener("change", stop, options);
    return () => {
      listeners.abort();
      stop();
    };
  }, []);
  return null;
}
