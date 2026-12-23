"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ThemeToggle() {
  const btnRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const updateIcon = () => {
      btn.innerHTML = document.body.classList.contains("light")
        ? `<i class="fa-solid fa-sun" aria-hidden="true"></i>`
        : `<i class="fa-solid fa-moon" aria-hidden="true"></i>`;
    };

    updateIcon();

    const handleClick = () => {
      const isLight = document.body.classList.toggle("light");
      updateIcon();
      
      gsap.fromTo(btn,
        { rotate: 0, scale: 0.5 },
        { rotate: 360, scale: 1, duration: 0.6, ease: "back.out(2)" }
      );
    };

    btn.addEventListener("click", handleClick);

    return () => {
      btn.removeEventListener("click", handleClick);
      gsap.killTweensOf(btn);
    };
  }, []);

  return (
    <button
      id="theme-toggle"
      className="theme-toggle-btn"
      aria-label="Switch between light and dark mode"
      ref={btnRef}
    >
    </button>
  );
}
EOF