"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ParticleBackground from "../components/ParticleBackground";
import Profile from "../components/Profile";
import LinkGrid from "../components/LinkGrid";
import ThemeToggle from "../components/ThemeToggle";
import ScrollToTop from "../components/ScrollToTop";
import Footer from "../components/Footer";

// Inline data to avoid circular dependency issues
const DATA = {
  profile: {
    name: "Muhammad Yasir",
    title: "Full-Stack Web Developer",
    tagline: "Building modern, animated & interactive web experiences",
    avatar: "/futuristic-links-dashboard/icon/image (4).png",
    badges: ["Full-Stack Developer", "AI Automation", "SOcial Media Pro", "Data Analyst", "Tech Blogger"]
  },
  links: [
    { name:"LinkedIn",        url:"https://linkedin.com/in/yasirawan4831",                  icon:"fa-brands fa-linkedin-in",   color:"#0A66C2", category:"Professional" },
    { name:"GitHub",          url:"https://github.com/YasirAwan4831",                       icon:"fa-brands fa-github",        color:"#ffffff",  category:"Professional" },
    { name:"Portfolio",       url:"https://yasirawaninfo.vercel.app/",                      icon:"fa-solid fa-globe",          color:"#00eaff",  category:"Professional" },
    { name:"Blogging", url:"https://yasir-personal-blog.web.app/blog", icon:"fa-solid fa-blog", color:"#FF6719", category:"Writing" },
    { name:"Kaggle",          url:"https://kaggle.com/yasirawan4831",                       icon:"fa-brands fa-kaggle",        color:"#20BEFF",  category:"Dev" },
    { name:"LeetCode",        url:"https://leetcode.com/u/YasirAwan4831",                   icon:"fa-solid fa-code",           color:"#FFA116",  category:"Dev" },
    { name:"Stack Overflow",  url:"https://stackoverflow.com/users/31822196/yasirawan4831", icon:"fa-brands fa-stack-overflow",color:"#F58025",  category:"Dev" },
    { name:"Hacker Rank",     url:"https://www.hackerrank.com/profile/YasirAwan4831",       icon:"fa-brands fa-hackerrank",    color:"#06f038",  category:"Dev" },
    { name:"CoderLegion",     url:"https://coderlegion.com/user/YasirAwan4831",             icon:"fa-solid fa-copyright",      color:"#8297ff",  category:"Dev" },
    { name:"Google Developer",url:"https://developers.google.com/profile/u/yasirawaninfo",  icon:"fa-brands fa-google",        color:"#4285F4",  category:"Dev" },
    { name:"Dev.to",          url:"https://dev.to/yasirawan4831",                           icon:"fa-brands fa-dev",           color:"#ffffff",  category:"Writing" },
    { name:"Medium",          url:"https://medium.com/@YasirAwan4831",                      icon:"fa-brands fa-medium",        color:"#ffffff",  category:"Writing" },
    { name:"Hashnode",        url:"https://hashnode.com/@YasirAwan4831",                    icon:"fa-brands fa-hashnode",      color:"#2962FF",  category:"Writing" },
    { name:"Substack",        url:"https://substack.com/@yasirwaninfo",                     icon:"fa-solid fa-newspaper",      color:"#FF6719",  category:"Writing" },
    { name:"ORCID",           url:"https://orcid.org/0009-0002-8711-6868",                  icon:"fa-brands fa-orcid",         color:"#A6CE39",  category:"Professional" },
    { name:"YouTube",         url:"https://www.youtube.com/@YasirTech-t1d",                 icon:"fa-brands fa-youtube",       color:"#FF0000",  category:"Social" },
    { name:"X (Twitter)",     url:"https://x.com/YasirAwan4831",                            icon:"fa-brands fa-x-twitter",     color:"#ffffff",  category:"Social" },
    { name:"Instagram",       url:"https://instagram.com/yasirawan4831",                    icon:"fa-brands fa-instagram",     color:"#E4405F",  category:"Social" },
    { name:"ASANI",           url:"https://asani.pk/profile/muhammad-yasir--2",             icon:"fa-solid fa-briefcase",      color:"#00c896",  category:"Social" },
    { name:"Facebook",        url:"https://facebook.com/profile.php?id=61575935942197",     icon:"fa-brands fa-facebook",      color:"#1877F2",  category:"Social" },
    { name:"TikTok",          url:"https://www.tiktok.com/@yasirawan4831",                  icon:"fa-brands fa-tiktok",        color:"#ebef07",  category:"Social" },
    { name:"Discord",         url:"https://discord.com/users/1298290889373913149",          icon:"fa-brands fa-discord",       color:"#5865F2",  category:"Social" },
    { name:"Portfolio 2",     url:"https://yasirawaninfo-data.vercel.app/",                icon:"fa-solid fa-globe",          color:"#42f51ea1",  category:"Data Analyst" },
    { name:"Portfolio 2",     url:"https://myasirawaninfo.vercel.app/",                     icon:"fa-solid fa-globe",          color:"#00eaff",  category:"Contact" },
    { name:"Gmail",           url:"mailto:my3154831409@gmail.com",                          icon:"fa-solid fa-envelope",       color:"#EA4335",  category:"Contact" },
    { name:"Outlook",         url:"mailto:my3154831409@hotmail.com",                        icon:"fa-brands fa-microsoft",     color:"#0078D4",  category:"Contact" },
    { name:"Kworkly",         url:"https://app.kworkly.com/freelancer-profile/1784619791174x238318453904174720",               icon:"fa-brands fa-k",     color:"#0078D4",  category:"Professional" },
    { name:"AI Lounge", url:"https://ai.lounge.ai/@yasirawan4831", icon:"fa-solid fa-people-group", color:"#7C3AED", category:"Professional" },
    { name:"Portfolio-3",     url:"https://yasirawaninfodev.vercel.app/",                   icon:"fa-solid fa-globe",          color:"#07f213",  category:"Professional" },
    { name:"AI-Internship Portfolio",     url:"https://yasirawaninfo-ai.vercel.app/",       icon:"fa-solid fa-globe",          color:"#f20707",  category:"Professional" },
    { name:"Behance",     url:"https://www.behance.net/muhammadyasir206",              icon:"fa-solid fa-palette",          color:"rgba(111, 203, 99, 0.57)",  category:"Graphic" },
    { name:"Devlyo", url:"https://devlyo.com/u/YasirAwan4831",  icon:"fa-solid fa-letter-d", color:"rgb(34, 245, 7)", category:"Developer Profession" },
  ]
};

export default function Home() {
  const appRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === "t" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const btn = document.getElementById("theme-toggle");
        if (btn) btn.click();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const cardFloatTweens = [];
    const context = gsap.context(() => {
      const avatar = document.querySelector(".profile-avatar");
      const h1 = document.querySelector(".profile__name");
      const h3 = document.querySelector(".profile__title");
      const p = document.querySelector(".profile__tagline");
      const badges = document.querySelectorAll(".badge");
      const cards = gsap.utils.toArray(".link-card", appRef.current);
      const footer = document.querySelector(".site-footer");

      if (avatar) {
        gsap.from(avatar, {
          scale: 0,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(2)",
          delay: 0.1
        });
      }

      if (h1) {
        gsap.from(h1, {
          opacity: 0,
          y: 50,
          skewX: -6,
          duration: 1,
          ease: "power4.out",
          delay: 0.5
        });
      }

      if (h3) {
        gsap.from(h3, {
          opacity: 0,
          y: 20,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.85
        });
      }

      if (p) {
        gsap.from(p, {
          opacity: 0,
          y: 15,
          duration: 0.6,
          ease: "power2.out",
          delay: 1.0
        });
      }

      if (badges.length > 0) {
        gsap.from(badges, {
          opacity: 0,
          scale: 0.6,
          y: 10,
          duration: 0.5,
          ease: "back.out(2)",
          stagger: 0.1,
          delay: 1.15
        });
      }

      gsap.from(".section-label", {
        opacity: 0,
        scaleX: 0.3,
        duration: 0.8,
        ease: "power3.out",
        delay: 1.4
      });

      if (cards.length > 0) {
        const cardRevealDelay = 1.6;
        const cardRevealDuration = 0.65;
        const cardStaggerAmount = 1.2;

        cards.forEach((card) => {
          card.dataset.floatY = -4 - Math.random() * 3;
        });

        gsap.from(cards, {
          opacity: 0,
          y: 60,
          scale: 0.85,
          rotateX: 15,
          duration: cardRevealDuration,
          ease: "back.out(1.6)",
          stagger: { amount: cardStaggerAmount, from: "start" },
          delay: cardRevealDelay
        });

        gsap.delayedCall(cardRevealDelay + cardStaggerAmount + cardRevealDuration + 0.05, () => {
          gsap.killTweensOf(cards);
          gsap.set(cards, { y: 0, scale: 1, rotateX: 0, opacity: 1 });
          cards.forEach((card, i) => {
            cardFloatTweens.push(gsap.to(card, {
              y: Number(card.dataset.floatY),
              repeat: -1,
              yoyo: true,
              duration: 2.8 + Math.random() * 1.2,
              ease: "sine.inOut",
              delay: i * 0.18
            }));
          });
        });
      }

      if (footer) {
        gsap.from(footer, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          delay: 2.8
        });
      }

      if (h1) {
        gsap.to(h1, {
          y: -7,
          repeat: -1,
          yoyo: true,
          duration: 3.2,
          ease: "sine.inOut",
          delay: 2.0
        });
      }

      if (avatar) {
        gsap.to(avatar, {
          rotateZ: 2,
          repeat: -1,
          yoyo: true,
          duration: 4,
          ease: "sine.inOut",
          delay: 2.5
        });
      }
    }, appRef);

    return () => {
      cardFloatTweens.forEach((tween) => tween.kill());
      context.revert();
    };
  }, []);

  return (
    <main id="app" aria-live="polite" ref={appRef}>
      <ParticleBackground />
      
      <Profile data={DATA} />
      
      <section className="section-label">
        <span>&#x2014;&nbsp; All Links &nbsp;&#x2014;</span>
      </section>
      
      <LinkGrid data={DATA} />
      
      <Footer />
      
      <ThemeToggle />
      <ScrollToTop />
    </main>
  );
}
