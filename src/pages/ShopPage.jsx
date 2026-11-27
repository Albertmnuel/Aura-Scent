import { useState } from 'react';
import FragranceCard from '../components/FragranceCard';

const CATEGORIES = ['All', 'Oud & Woody', 'Amber & Vanilla', 'Floral & Velvet', 'Citrus & Fresh'];

export default function ShopPage({ fragrances }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = fragrances.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      (item.notes || '').toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b47b38] dark:text-[#d49a45]">
            Complete Parfumerie Archive
          </p>
          <h1 className="mt-1 font-serif text-4xl font-bold">
            Fragrance Collection ({filtered.length})
          </h1>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by scent name or note (oud, vanilla, rose)..."
          className="w-full rounded-full border border-[#d49a45]/35 bg-white px-5 py-2.5 text-sm outline-none focus:border-[#d49a45] md:w-80 dark:bg-[#1f140d]"
        />
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              category === cat
                ? 'bg-[#d49a45] text-[#160e09]'
                : 'border border-[#d49a45]/30 hover:border-[#d49a45]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <FragranceCard key={item.id} fragrance={item} />
        ))}
      </div>
    </section>
  );
}