export default function PageHero({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="bg-black text-white pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <p className="text-xs tracking-widest uppercase text-white/50 mb-6">{label}</p>
        <h1 className="text-[clamp(2.25rem,6vw,5rem)] font-black leading-[0.95] tracking-[-0.03em] mb-8 max-w-4xl">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-white/65 leading-relaxed max-w-2xl">{intro}</p>
      </div>
    </section>
  );
}
