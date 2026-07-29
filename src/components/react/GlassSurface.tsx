import { type ReactNode, useRef, useEffect } from "react";

interface Props {
  children: ReactNode;
  width?: number;
  height?: number;
  borderRadius?: number;
  className?: string;
}

export default function GlassSurface({
  children,
  width,
  height,
  borderRadius = 24,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.setProperty("--glow-opacity", "1");
    };

    const onLeave = () => {
      el.style.setProperty("--glow-opacity", "0");
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`glass-card group ${className}`}
      style={{
        width: width ? `${width}px` : undefined,
        height: height ? `${height}px` : undefined,
        borderRadius: `${borderRadius}px`,
      }}
    >
      {children}
    </div>
  );
}
