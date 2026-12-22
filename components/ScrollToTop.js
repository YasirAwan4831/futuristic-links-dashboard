"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ScrollToTop() {
  const btnRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleScroll = () => {
      btn.classList.toggle("visible", window.scrollY > 320);
    };

    const handleClick = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      gsap.fromTo(btn, 
        { scale: 0.7 }, 
        { scale: 1, duration: 0.5, ease: "elastic.out(1.2, 0.5)" }
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    btn.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      btn.removeEventListener("click", handleClick);
      gsap.killTweensOf(btn);
    };
  }, []);

  return (
    <button 
      id="scroll-top" 
      className="theme-toggle-btn"
      aria-label="Scroll to top"
      ref={btnRef}
    >
      <i className="fa-solid fa-chevron-up" aria-hidden="true"></i>
    </button>
  );
}
