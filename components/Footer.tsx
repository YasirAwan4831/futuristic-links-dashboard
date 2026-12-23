"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <span>&copy; {year}</span>
      <a href="https://yasirawaninfo.vercel.app/" target="_blank" rel="noopener">
        Muhammad Yasir
      </a>
      <span>&nbsp;&middot;&nbsp;</span>
      <span>Built with <span style={{ color: "#00f5ff", animation: "glowPulse 2s ease-in-out infinite" }}>❤</span> &amp; JavaScript</span>
    </footer>
  );
}
