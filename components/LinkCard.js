"use client"

import gsap from "gsap";

export default function LinkCard({ link }) {
  const handleMouseEnter = (event) => {
    const card = event.currentTarget;
    gsap.killTweensOf(card);
    gsap.to(card, {
      y: -12,
      scale: 1.05,
      duration: 0.35,
      ease: "back.out(1.8)"
    });
  };

  const handleMouseLeave = (event) => {
    const card = event.currentTarget;
    gsap.killTweensOf(card);
    const floatY = parseFloat(card.dataset.floatY || "0");
    gsap.to(card, {
      y: floatY,
      scale: 1,
      duration: 0.4,
      ease: "power3.out"
    });
  };

  const handleMouseDown = (event) =>
    gsap.to(event.currentTarget, { scale: 0.95, duration: 0.1 });
  const handleMouseUp = (event) =>
    gsap.to(event.currentTarget, { scale: 1.05, duration: 0.15, ease: "back.out(2)" });
  const handleTouchStart = (event) =>
    gsap.to(event.currentTarget, { scale: 0.96, duration: 0.1 });
  const handleTouchEnd = (event) =>
    gsap.to(event.currentTarget, { scale: 1, duration: 0.3, ease: "back.out(1.5)" });

  return (
    <a 
      href={link.url} 
      className="link-card"
      target={link.url.startsWith("mailto:") ? "_self" : "_blank"}
      rel={link.url.startsWith("mailto:") ? "" : "noopener noreferrer"}
      aria-label={link.name}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <i className={`${link.icon}`} style={{ color: link.color }} aria-hidden="true"></i>
      <span>{link.name}</span>
      <small className="card-tag">{link.category}</small>
    </a>
  );
}
