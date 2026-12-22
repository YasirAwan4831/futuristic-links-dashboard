"use client"

import LinkCard from "./LinkCard";

export default function LinkGrid({ data }) {
  return (
    <section className="links-grid" aria-label="Social and professional links">
      {data.links.map((link, index) => (
        <LinkCard key={index} link={link} />
      ))}
    </section>
  );
}
