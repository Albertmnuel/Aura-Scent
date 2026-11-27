import { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { formatNaira } from '../lib/supabase';
import { VOLUME_VARIANTS } from '../data/fragrances';

export default function FragranceCard({ fragrance }) {
  const variants = fragrance.volumes?.length ? fragrance.volumes : VOLUME_VARIANTS;
  const [selectedVol, setSelectedVol] = useState(variants[1] || variants[0]);
  const addItem = useCartStore((s) => s.addItem);

  const displayPrice = Math.round(fragrance.price * (selectedVol?.multiplier || 1));

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d49a45]/20 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#d49a45]/60 dark:bg-[#1f140d]">
      <div>
        <div className="relative h-60 overflow-hidden bg-[#efe7dc] dark:bg-[#2a1b12]">
          <img
            src={fragrance.image}
            alt={fragrance.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-full bg-[#160e09]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#d49a45] backdrop-blur-xs">
            {fragrance.category}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-[#1f140d] dark:text-[#f8f3ec]">
              {fragrance.name}
            </h3>
            <span className="shrink-0 font-semibold text-[#b47b38] dark:text-[#d49a45]">
              {formatNaira(displayPrice)}
            </span>
          </div>

          {fragrance.notes && (
            <p className="mt-1.5 text-xs font-medium text-[#b47b38]/90 dark:text-[#d49a45]/85">
              Notes: {fragrance.notes}
            </p>
          )}

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#1f140d]/70 dark:text-[#f8f3ec]/70">
            {fragrance.description}
          </p>

          {/* Volume Variant Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {variants.map((vol) => {
              const active = selectedVol?.size === vol.size;
              return (
                <button
                  key={vol.size}
                  type="button"
                  onClick={() => setSelectedVol(vol)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? 'border-[#d49a45] bg-[#d49a45] text-[#160e09] font-semibold'
                      : 'border-[#d49a45]/25 text-[#1f140d]/75 hover:border-[#d49a45] dark:text-[#f8f3ec]/75'
                  }`}
                >
                  {vol.size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-5 pb-5">
        <button
          type="button"
          onClick={() => addItem(fragrance, selectedVol)}
          className="w-full rounded-xl bg-[#1f140d] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#faf6f0] transition hover:bg-[#d49a45] hover:text-[#160e09] dark:bg-[#d49a45] dark:text-[#160e09] dark:hover:bg-[#e2ac5c]"
        >
          Add to Bag · {formatNaira(displayPrice)}
        </button>
      </div>
    </article>
  );
}