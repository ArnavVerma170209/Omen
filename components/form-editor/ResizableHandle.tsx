"use client";

import { useRef } from "react";

type ResizableHandleProps = {
  side: "left" | "right";
  width: number;
  onWidthChange: (width: number) => void;
  minWidth?: number;
  maxWidth?: number;
};

export default function ResizableHandle({
  side,
  width,
  onWidthChange,
  minWidth = 200,
  maxWidth = 440,
}: ResizableHandleProps) {
  const dragStart = useRef<{ x: number; width: number } | null>(null);

  const clamp = (value: number) =>
    Math.min(maxWidth, Math.max(minWidth, value));

  return (
    <div
      role="separator"
      aria-label={`Resize ${side} sidebar`}
      aria-orientation="vertical"
      aria-valuemin={minWidth}
      aria-valuemax={maxWidth}
      aria-valuenow={width}
      tabIndex={0}
      onPointerDown={(event) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragStart.current = { x: event.clientX, width };
      }}
      onPointerMove={(event) => {
        if (!dragStart.current) return;
        const direction = side === "left" ? 1 : -1;
        const delta = (event.clientX - dragStart.current.x) * direction;
        onWidthChange(clamp(dragStart.current.width + delta));
      }}
      onPointerUp={() => {
        dragStart.current = null;
      }}
      onLostPointerCapture={() => {
        dragStart.current = null;
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const direction =
          (event.key === "ArrowRight" ? 1 : -1) * (side === "left" ? 1 : -1);
        onWidthChange(clamp(width + direction * 16));
      }}
      className={`absolute inset-y-0 z-20 w-1.5 touch-none cursor-col-resize bg-transparent outline-none transition-colors hover:bg-teal-500/30 focus-visible:bg-teal-500/30 ${
        side === "left" ? "-right-[3px]" : "-left-[3px]"
      }`}
    />
  );
}
