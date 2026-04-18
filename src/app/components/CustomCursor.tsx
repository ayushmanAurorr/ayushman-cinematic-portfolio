import { useEffect, useState, useRef } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [hasMoved, setHasMoved] = useState(false);
  const ringRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!hasMoved) setHasMoved(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [data-cursor]");
      if (interactive) {
        setIsHovering(true);
        setCursorText(interactive.getAttribute("data-cursor") || "");
      } else {
        setIsHovering(false);
        setCursorText("");
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [hasMoved]);

  // Animate the ring trailing the dot with requestAnimationFrame
  useEffect(() => {
    const animate = () => {
      ringRef.current.x += (pos.x - ringRef.current.x) * 0.12;
      ringRef.current.y += (pos.y - ringRef.current.y) * 0.12;
      setRingPos({ x: ringRef.current.x, y: ringRef.current.y });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [pos]);

  if (!hasMoved) return null;

  const dotSize = isHovering ? (cursorText ? 80 : 50) : isPressed ? 8 : 14;
  const ringSize = isHovering ? 70 : isPressed ? 20 : 44;

  return (
    <>
      {/* Outer ring - trails behind */}
      <div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          transform: `translate(${ringPos.x - ringSize / 2}px, ${ringPos.y - ringSize / 2}px)`,
          width: ringSize,
          height: ringSize,
          borderRadius: "50%",
          border: `${isHovering ? 2.5 : 1.5}px solid rgba(255,255,255,0.85)`,
          boxShadow: "0 0 10px 2px rgba(255,255,255,0.4)",
          pointerEvents: "none",
          zIndex: 2147483647,
          transition: "width 0.3s, height 0.3s, border-width 0.3s",
          willChange: "transform",
        }}
      />

      {/* Center dot */}
      <div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          transform: `translate(${pos.x - dotSize / 2}px, ${pos.y - dotSize / 2}px) scale(${isPressed ? 0.7 : 1})`,
          width: dotSize,
          height: dotSize,
          borderRadius: "50%",
          backgroundColor: "rgba(255,255,255,0.95)",
          boxShadow: isHovering
            ? "0 0 18px 6px rgba(255,255,255,0.5)"
            : "0 0 6px 2px rgba(255,255,255,0.35)",
          pointerEvents: "none",
          zIndex: 2147483647,
          transition: "width 0.25s, height 0.25s, transform 0.15s, box-shadow 0.3s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          willChange: "transform",
        }}
      >
        {cursorText && isHovering && (
          <span
            style={{
              color: "#0A0A0A",
              fontSize: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontWeight: 700,
              textAlign: "center",
              lineHeight: 1.2,
              userSelect: "none",
            }}
          >
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
}