import LinkCard from "./LinkCard";

export default function LinkGrid({ data }: { data: { links: Array<{ name: string; url: string; icon: string; color: string; category: string }> }}) {
  return (
    <section className="links-grid" aria-label="Social and professional links">
      {data.links.map((link, index) => (
        <LinkCard key={index} link={link} />
      ))}
    </section>
  );
}
