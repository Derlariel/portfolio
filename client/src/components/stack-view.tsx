"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import type { createStack } from "./build-stack";

type Rotation = { yaw: number; pitch: number };
type Drag = Rotation & { id: number; x: number; y: number };
const origin: Rotation = { yaw: 0, pitch: 0 };

export function StackView() {
  const host = useRef<HTMLDivElement>(null);
  const target = useRef<Rotation>(origin);
  const drag = useRef<Drag | null>(null);
  const invalidate = useRef(() => {});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let stack: ReturnType<typeof createStack> | undefined;
    let observer: ResizeObserver | undefined;
    let frame = 0;
    let disposed = false;
    let rotation = origin;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function render() {
      frame = 0;
      const next = target.current;
      const yaw = next.yaw - rotation.yaw;
      const pitch = next.pitch - rotation.pitch;
      if (!motion.matches && Math.abs(yaw) + Math.abs(pitch) > 0.002) {
        rotation = { yaw: rotation.yaw + yaw * 0.19, pitch: rotation.pitch + pitch * 0.19 };
        frame = requestAnimationFrame(render);
      } else {
        rotation = next;
      }
      stack?.draw(rotation);
    }

    invalidate.current = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    function contextLost(event: Event) {
      event.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      setReady(false);
    }

    function contextRestored() {
      invalidate.current();
      setReady(true);
    }

    element.addEventListener("webglcontextlost", contextLost, true);
    element.addEventListener("webglcontextrestored", contextRestored, true);

    import("./build-stack").then(({ createStack }) => {
      if (disposed) return;
      stack = createStack(element);
      stack.resize();
      stack.draw(rotation);
      observer = new ResizeObserver(() => {
        stack?.resize();
        stack?.draw(rotation);
      });
      observer.observe(element);
      setReady(true);
    }).catch(() => {
      if (!disposed) setReady(false);
    });

    return () => {
      disposed = true;
      observer?.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener("webglcontextlost", contextLost, true);
      element.removeEventListener("webglcontextrestored", contextRestored, true);
      stack?.dispose();
      invalidate.current = () => {};
    };
  }, []);

  function rotate(yaw: number, pitch: number) {
    target.current = { yaw, pitch: Math.max(-0.34, Math.min(0.42, pitch)) };
    invalidate.current();
  }

  function reset() {
    target.current = origin;
    invalidate.current();
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!ready || !event.isPrimary || event.button !== 0) return;
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, ...target.current,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.id !== event.pointerId) return;
    rotate(start.yaw + (event.clientX - start.x) * 0.011, start.pitch + (event.clientY - start.y) * 0.008);
  }

  function stopDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id === event.pointerId) drag.current = null;
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    const { yaw, pitch } = target.current;
    switch (event.key) {
      case "ArrowLeft": rotate(yaw - 0.26, pitch); break;
      case "ArrowRight": rotate(yaw + 0.26, pitch); break;
      case "ArrowUp": rotate(yaw, pitch - 0.12); break;
      case "ArrowDown": rotate(yaw, pitch + 0.12); break;
      case "Home": reset(); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <figure className="stack-view">
      <div className="stack-caption type-label"><span /> {ready ? "Interactive stack" : "Application stack"}</div>
      <div
        className="stack-stage"
        data-ready={ready}
        ref={host}
        role="group"
        aria-label="Three-dimensional stack of computer components"
        aria-describedby={ready ? "stack-instructions" : undefined}
        tabIndex={ready ? 0 : undefined}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
        onKeyDown={handleKey}
      >
        <div className="stack-poster" aria-hidden="true" />
      </div>
      {ready && (
        <div className="stack-controls type-label">
          <span id="stack-instructions">Drag or use arrow keys</span>
          <button type="button" onClick={reset} title="Reset model view"><span aria-hidden="true">↺</span> Reset</button>
        </div>
      )}
    </figure>
  );
}
