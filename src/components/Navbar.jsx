import { useCartStore } from '../store/useCartStore';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'product', label: 'Product' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'contact', label: 'Contact Us' },
];

export default function Navbar({ activePage, setActivePage, darkMode, setDarkMode }) {
  const openCart = useCartStore((s) => s.openCart);
  const totalCount = useCartStore((s) => s.getTotalCount());

  return (
    <header className="sticky top-0 z-40 border-b border-[#d49a45]/15 bg-[#faf6f0]/95 backdrop-blur-md transition-colors dark:bg-[#160e09]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => setActivePage('home')}
          className="group flex items-center gap-3 text-left"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#d49a45]/60 bg-[#0d0907] shadow-md shadow-[#d49a45]/15 transition-transform duration-300 group-hover:scale-105">
            <img
              src="/aura-logo.jpg"
              alt="Aura Scents Logo"
              className="h-full w-full scale-105 object-cover"
            />
          </span>
          <span>
            <span className="block font-serif text-xl font-semibold leading-none tracking-wide text-[#1f140d] dark:text-[#f8f3ec]">
              Aura Scent
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] text-[#b47b38] dark:text-[#d49a45]">
              PARFUMERIE
            </span>
          </span>
        </button>

        {/* Center Nav Links */}
        <nav className="hidden items-center gap-6 lg:gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => setActivePage(link.id)}
                className={`relative py-1 text-sm font-medium transition ${
                  isActive
                    ? 'text-[#b47b38] dark:text-[#d49a45]'
                    : 'text-[#1f140d]/75 hover:text-[#1f140d] dark:text-[#f8f3ec]/75 dark:hover:text-[#f8f3ec]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#b47b38] dark:bg-[#d49a45]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Admin Pill, Theme Toggle, Bag */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setActivePage('admin')}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              activePage === 'admin'
                ? 'border-[#d49a45] bg-[#d49a45] text-[#160e09]'
                : 'border-[#d49a45]/30 bg-[#d49a45]/5 text-[#1f140d] hover:border-[#d49a45] dark:text-[#f8f3ec]'
            }`}
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="4" y="11" width="16" height="9" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            Admin
          </button>

          {/* Pill Dark/Light Theme Switch */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark or light theme"
            className="relative flex h-8 w-14 items-center rounded-full border border-[#d49a45]/35 bg-[#efe7dc] p-1 transition dark:bg-[#24160e]"
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full bg-[#d49a45] text-[#160e09] shadow transition-transform duration-300 ${
                darkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            >
              {darkMode ? (
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                </svg>
              ) : (
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              )}
            </span>
          </button>

          {/* Bag Button */}
          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping bag"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#d49a45]/35 bg-[#d49a45]/5 text-[#1f140d] transition hover:border-[#d49a45] dark:text-[#f8f3ec]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 7h12l1 13H5L6 7Z" />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" />
            </svg>
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d49a45] px-1 text-[10px] font-bold text-[#160e09]">
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Strip */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto border-t border-[#d49a45]/10 px-3 py-2 md:hidden">
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => setActivePage(link.id)}
            className={`shrink-0 text-xs font-medium ${
              activePage === link.id
                ? 'text-[#b47b38] dark:text-[#d49a45]'
                : 'text-[#1f140d]/70 dark:text-[#f8f3ec]/70'
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>
    </header>
  );
}