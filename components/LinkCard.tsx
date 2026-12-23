"use client"

import gsap from "gsap";

export default function LinkCard({ link }: { link: { name: string; url: string; icon: string; color: string; category: string } }) {
  const handleMouseEnter = (event) => {
    const card = event.currentTarget;
    gsap.killTweensOf(card);
    gsap.to(card, {
      y: -12,
      scale: 1.05,
      duration: 0.35,
      ease: "back.out(1.8)",
    });
  };

  const handleMouseLeave = (event) => {
    const card = event.currentTarget;
    gsap.killTweensOf(card);
    gsap.to(card, {
      y: 0,
      scale: 1,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleMouseDown = (event) =>
    gsap.to(event.currentTarget, { scale: 0.95, duration: 0.1 });
  const handleMouseUp = (event) =>
    gsap.to(event.currentTarget, { scale: 1.05, duration: 0.15, ease: "back.out(2)" });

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
      onTouchStart={handleMouseEnter}
      onTouchEnd={handleMouseLeave}
    >
      <i className={`${link.icon}`} style={{ color: link.color }} aria-hidden="true"></i>
      <span>{link.name}</span>
      <small className="card-tag">{link.category}</small>
    </a>
  );
}
