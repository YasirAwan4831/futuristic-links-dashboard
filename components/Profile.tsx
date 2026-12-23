"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Profile({ data }: { data: { profile: { name: string; title: string; tagline: string; avatar: string; badges: string[] } } }) {
  return (
    <section className="profile" aria-label="Profile section">
      <div className="profile-avatar">
        <img
          src={data.profile.avatar}
          alt={`${data.profile.name} profile photo`}
          loading="eager"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = "none";
            const fallback = document.createElement("div");
            fallback.style.width = "100%";
            fallback.style.height = "100%";
            fallback.style.display = "flex";
            fallback.style.alignItems = "center";
            fallback.style.justifyContent = "center";
            fallback.style.fontFamily = "var(--font-display)";
            fallback.style.fontSize = "2rem";
            fallback.style.fontWeight = "900";
            fallback.style.color = "var(--cyan)";
            fallback.style.background = "var(--bg-card)";
            fallback.style.textAlign = "center";
            fallback.textContent = "MY";
            target.parentNode?.appendChild(fallback);
          }}
        />
      </div>

      <h1 className="profile__name">{data.profile.name}</h1>
      <h3 className="profile__title">{data.profile.title}</h3>
      <p className="profile__tagline">{data.profile.tagline}</p>

      <div className="profile-badges">
        {data.profile.badges.map((badge, index) => (
          <span key={index} className="badge">{badge}</span>
        ))}
      </div>
    </section>
  );
}
EOF