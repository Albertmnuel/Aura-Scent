export default function Footer({ setActivePage }) {
  return (
    <footer className="border-t border-[#d49a45]/20 bg-[#f2eadf] text-[#1f140d]/80 dark:bg-[#120b07] dark:text-[#f8f3ec]/75">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {/* Brand Column */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d49a45]/40 bg-[#d49a45]/10 text-[#d49a45]">
              ✦
            </span>
            <div>
              <p className="font-serif text-xl font-bold leading-none text-[#1f140d] dark:text-[#f8f3ec]">
                Aura Scent
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#b47b38] dark:text-[#d49a45]">
                PARFUMERIE
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed opacity-80">
            Artisanal extraits, rare Arabian ouds, and hand-decanted niche fragrances crafted for
            unforgettable presence.
          </p>
          <p className="mt-3 font-serif text-sm italic text-[#b47b38] dark:text-[#d49a45]">
            “Confidence In Every Spray”
          </p>
        </div>

        {/* Navigation Column */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b47b38] dark:text-[#d49a45]">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
            {[
              ['home', 'Home'],
              ['product', 'Fragrance Collection (26)'],
              ['services', 'Bespoke & Event Services'],
              ['about', 'Our Heritage & Craft'],
              ['contact', 'Concierge & Contact'],
            ].map(([id, label]) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => {
                    setActivePage(id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="transition hover:text-[#d49a45]"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Boutique Information */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b47b38] dark:text-[#d49a45]">
            Boutique &amp; Dispatch
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs opacity-85">
            <li>MOUNTAIN TOP UNIVERSITY, OGUNSTATE, Nigeria.</li>
            <li>Mon – Sat: 9:00 AM – 7:00 PM (WAT)</li>
            <li>Same-day Lagos delivery · 48hr Nationwide</li>
            <li>ilodubaonyebuchi@gmail.com</li>
          </ul>
        </div>

        {/* Socials Column */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b47b38] dark:text-[#d49a45]">
            Connect With Us
          </h3>
          <p className="mt-4 text-xs leading-relaxed opacity-80">
            Follow new decant drops, layering guides, and limited private batch announcements.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {[
              { label: 'Instagram', href: 'https://instagram.com' },
              { label: 'TikTok', href: 'https://tiktok.com' },
              { label: 'WhatsApp', href: 'https://wa.me/2349031413117' },
              { label: 'Telegram', href: 'https://t.me/deraboy9' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#d49a45]/35 bg-[#d49a45]/5 px-3.5 py-1.5 text-xs font-medium transition hover:border-[#d49a45] hover:bg-[#d49a45] hover:text-[#160e09]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar with Glowing Albertdev.tech Credit */}
      <div className="border-t border-[#d49a45]/15 px-4 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs sm:flex-row">
          <p className="opacity-70">
            © {new Date().getFullYear()} Aura Scent Parfumerie. All rights reserved.
          </p>
          <p className="tracking-wide">
            Created by{' '}
            <a
              href="https://albert-dev-omega.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="albert-glow font-semibold text-[#b47b38] transition hover:underline dark:text-[#d49a45]"
            >
              Albertdev.tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}