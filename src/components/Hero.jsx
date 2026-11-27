export default function Hero({ onExploreClick, onServicesClick }) {
  return (
    <section className="relative overflow-hidden border-b border-[#d49a45]/15 bg-gradient-to-br from-[#f6efe5] via-[#faf6f0] to-[#ede2d2] py-20 sm:py-28 dark:from-[#160e09] dark:via-[#1e130c] dark:to-[#2b1a10]">
      {/* Warm Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-[#d49a45]/15 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d49a45]/35 bg-[#d49a45]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9e6828] dark:text-[#d49a45]">
            <span>✦</span> ARTISANAL &amp; NICHE FRAGRANCE HOUSE
          </div>

          <h1 className="mt-6 font-serif text-5xl font-bold tracking-tight text-[#1f140d] sm:text-7xl dark:text-[#f8f3ec]">
            Aura Scent
          </h1>

          <p className="mt-3 font-serif text-2xl italic text-[#b47b38] sm:text-3xl dark:text-[#d49a45]">
            “Confidence In Every Spray”
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#1f140d]/75 sm:text-base dark:text-[#f8f3ec]/75">
            Discover long-lasting extrait perfumes, rare Arabian ouds, and hand-decanted
            luxury signatures crafted to linger from morning meetings to late-night outings.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="rounded-full bg-[#d49a45] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#160e09] shadow-lg shadow-[#d49a45]/20 transition hover:bg-[#e0aa58]"
            >
              Explore Fragrance Collection
            </button>
            <button
              type="button"
              onClick={onServicesClick}
              className="rounded-full border border-[#d49a45]/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#1f140d] transition hover:bg-[#d49a45]/10 dark:text-[#f8f3ec]"
            >
              Bespoke &amp; Event Services
            </button>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="animate-float relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-[#d49a45]/30 bg-[#24160e] p-3 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85"
              alt="Aura Scent Signature Bottle"
              className="h-[400px] w-full rounded-2xl object-cover"
            />
            <div className="absolute right-6 bottom-6 left-6 rounded-2xl border border-[#d49a45]/30 bg-[#160e09]/85 p-4 backdrop-blur-md">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d49a45]">
                Extrait de Parfum · 30% Oil Concentration
              </p>
              <p className="mt-1 font-serif text-lg text-[#f8f3ec]">
                Velvet Oud Royale — ₦68,000
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}