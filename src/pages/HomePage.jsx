import { useState } from 'react';
import Hero from '../components/Hero';
import FragranceCard from '../components/FragranceCard';

const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_URL || 'https://formspree.io/f/YOUR_FORMSPREE_ID';

export default function HomePage({ fragrances, setActivePage }) {
  const featured = fragrances.filter((f) => f.featured).slice(0, 6);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    scentBought: '',
    rating: '5 — Exceptional Longevity',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', text: '' });

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Aura Scent Client Feedback from ${formData.name}`,
          ...formData,
        }),
      });

      if (response.ok) {
        setStatus({
          state: 'success',
          text: 'Thank you! Your fragrance review has been delivered to our team.',
        });
        setFormData({
          name: '',
          email: '',
          scentBought: '',
          rating: '5 — Exceptional Longevity',
          message: '',
        });
      } else {
        setStatus({
          state: 'error',
          text: 'Could not send feedback right now. Verify your Formspree form ID in HomePage.jsx or .env.',
        });
      }
    } catch {
      setStatus({
        state: 'error',
        text: 'Network error while sending feedback. Please check your connection and try again.',
      });
    }
  };

  return (
    <div>
      <Hero
        onExploreClick={() => setActivePage('product')}
        onServicesClick={() => setActivePage('services')}
      />

      {/* Featured Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b47b38] dark:text-[#d49a45]">
              Curated Private Blends
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
              Signature Best Sellers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActivePage('product')}
            className="self-start rounded-full border border-[#d49a45]/40 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#b47b38] transition hover:bg-[#d49a45] hover:text-[#160e09] dark:text-[#d49a45]"
          >
            View All {fragrances.length} Scents →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <FragranceCard key={item.id} fragrance={item} />
          ))}
        </div>
      </section>

      {/* Homepage-Only Client Feedback Form (Right Before Footer) */}
      <section className="border-t border-[#d49a45]/15 bg-[#f4ece0]/80 py-20 dark:bg-[#1b110b]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d49a45]/35 bg-[#d49a45]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9e6828] dark:text-[#d49a45]">
              ✦ Client Impressions
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              Share Your Scent Experience
            </h2>
            <p className="mt-4 text-sm leading-relaxed opacity-80">
              Every bottle leaves our parfumerie crafted for lasting sillage. Tell us how your
              chosen fragrance wore through your day, the compliments it drew, or which notes
              you would love to see next.
            </p>
            <div className="mt-6 rounded-2xl border border-[#d49a45]/25 bg-white/80 p-4 text-xs dark:bg-[#160e09]/80">
              <p className="font-semibold text-[#b47b38] dark:text-[#d49a45]">
                Verified Fragrance Community
              </p>
              <p className="mt-1 opacity-75">
                Your feedback goes directly to our perfumer desk and helps shape upcoming private
                batch releases.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleFeedbackSubmit}
            className="space-y-4 rounded-3xl border border-[#d49a45]/25 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:bg-[#160e09]"
          >
            {status.text && (
              <div
                className={`rounded-xl border p-3.5 text-xs ${
                  status.state === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                }`}
              >
                {status.text}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium opacity-80">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Chidinma O."
                  className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium opacity-80">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium opacity-80">
                  Fragrance Purchased
                </label>
                <input
                  type="text"
                  name="scentBought"
                  value={formData.scentBought}
                  onChange={(e) => setFormData({ ...formData, scentBought: e.target.value })}
                  placeholder="e.g. Velvet Oud Royale (50ml)"
                  className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium opacity-80">
                  Sillage &amp; Longevity Rating
                </label>
                <select
                  name="rating"
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                  className="w-full rounded-xl border border-[#d49a45]/30 bg-[#faf6f0] px-4 py-2.5 text-sm outline-none focus:border-[#d49a45] dark:bg-[#1f140d]"
                >
                  <option value="5 — Exceptional Longevity">5 ★ — Exceptional Longevity</option>
                  <option value="4 — Rich & Memorable">4 ★ — Rich &amp; Memorable</option>
                  <option value="3 — Pleasant Daily Wear">3 ★ — Pleasant Daily Wear</option>
                  <option value="Suggestion / Custom Request">Suggestion / Custom Request</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium opacity-80">Your Feedback *</label>
              <textarea
                name="message"
                rows="3"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about the scent notes, packaging, or delivery experience..."
                className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
              />
            </div>

            <button
              type="submit"
              disabled={status.state === 'submitting'}
              className="w-full rounded-xl bg-[#d49a45] py-3 text-xs font-bold uppercase tracking-widest text-[#160e09] shadow-md shadow-[#d49a45]/20 transition hover:bg-[#e2ac5c] disabled:opacity-60 sm:w-auto sm:px-8"
            >
              {status.state === 'submitting' ? 'Sending Feedback...' : 'Submit Feedback'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}