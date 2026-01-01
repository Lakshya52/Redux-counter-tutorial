import { useEffect, useRef, useState } from "react";

const BASE_SIZE = 10; // px

const CursorFollower = () => {
  const cursorRef = useRef(null);

  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Track mouse
  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX + 10, y: e.clientY + 10 });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="
      h-[1vw] w-[1vw]
        pointer-events-none
        fixed top-0 left-0 z-2000
        flex items-center justify-center
        rounded-full
        backdrop-invert backdrop-filter
        bg-white/2
        text-white text-[2px] font-semibold uppercase tracking-widest
        transition-transform duration-200 ease-out
      "
        style={{
          transform: `
          translate(${position.x}px, ${position.y}px)
          
        `,
        }}
      ></div>
    </>
  );
};

export default CursorFollower;
