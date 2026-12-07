"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface DragScrollProps {
  children: React.ReactNode;
  className?: string;
}

export function DragScroll({ children, className }: DragScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const stateRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    hasMoved: false,
  });

  function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    stateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      hasMoved: false,
    };
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el || !stateRef.current.isDown) return;

    const x = e.pageX - el.offsetLeft;
    const walk = x - stateRef.current.startX;
    if (Math.abs(walk) > 5) {
      if (!stateRef.current.hasMoved) {
        stateRef.current.hasMoved = true;
        setIsDragging(true);
      }
      e.preventDefault();
      el.scrollLeft = stateRef.current.scrollLeft - walk;
    }
  }

  function stopDragging() {
    stateRef.current.isDown = false;
    setTimeout(() => {
      stateRef.current.hasMoved = false;
      setIsDragging(false);
    }, 0);
  }

  function handleClickCapture(e: React.MouseEvent<HTMLDivElement>) {
    if (stateRef.current.hasMoved) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={stopDragging}
      onMouseLeave={stopDragging}
      onClickCapture={handleClickCapture}
      className={cn(
        "no-scrollbar flex overflow-x-auto select-none",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className,
      )}
    >
      {children}
    </div>
  );
}
