import { useEffect, useState } from 'react';
import { supabase, formatNaira } from '../lib/supabase';

const EMPTY_FORM = {
  name: '',
  category: 'Oud & Woody',
  size: '50ml',
  price: '',
  stock: '15',
  notes: '',
  description: '',
  image:
    'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80',
};

export default function AdminPage({ fragrances, onFragranceAdded, onFragranceDeleted }) {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [form, setForm] = useState(EMPTY_FORM);
  const [orders, setOrders] = useState([]);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Check current Supabase session and listen for auth state changes
  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data?.session || null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch customer orders once authenticated
  useEffect(() => {
    if (!supabase || !session) return;
    supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (Array.isArray(data)) setOrders(data);
      });
  }, [session]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);

    if (!supabase) {
      setAuthError('Supabase is not configured. Check your .env file and restart Vite.');
      setSigningIn(false);
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setSigningIn(false);

    if (error) {
      setAuthError(error.message || 'Invalid email or password.');
      return;
    }

    setSession(data.session);
    setPassword('');
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setOrders([]);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');

    const unitPrice = Number(form.price) || 8000;
    const payload = {
      name: form.name.trim(),
      category: form.category,
      price: unitPrice,
      stock: Number(form.stock) || 15,
      volumes: [{ size: form.size, price: unitPrice }],
      notes: form.notes.trim(),
      description: form.description.trim(),
      image: form.image.trim() || EMPTY_FORM.image,
      featured: true,
    };

    if (!supabase) {
      onFragranceAdded({ ...payload, id: `local-${Date.now()}` });
      setSaving(false);
      setFeedback(`Added "${payload.name}" to catalog.`);
      setForm(EMPTY_FORM);
      return;
    }

    const { data, error } = await supabase
      .from('fragrances')
      .insert([payload])
      .select()
      .single();

    setSaving(false);

    if (error) {
      onFragranceAdded({ ...payload, id: `local-${Date.now()}` });
      setFeedback(`Added locally (${error.message}).`);
      setForm(EMPTY_FORM);
      return;
    }

    onFragranceAdded(data);
    setFeedback(`"${data.name}" saved to Supabase.`);
    setForm(EMPTY_FORM);
  };

  const handleDelete = async (item) => {
    if (supabase && !String(item.id).startsWith('aura-')) {
      await supabase.from('fragrances').delete().eq('id', item.id);
    }
    onFragranceDeleted(item.id);
    setFeedback(`Removed "${item.name}".`);
  };

  if (authLoading) {
    return (
      <section className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="font-serif text-xl text-[#b47b38] dark:text-[#d49a45]">
          Verifying Admin Session...
        </p>
      </section>
    );
  }

  // Admin Login Gate
  if (!session) {
    return (
      <section className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-[#d49a45]/30 bg-white p-7 shadow-xl sm:p-8 dark:bg-[#1f140d]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b47b38] dark:text-[#d49a45]">
            Restricted Parfumerie Access
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold">Admin Sign In</h1>
          <p className="mt-2 text-xs leading-relaxed opacity-75">
            Sign in with your administrator email and password to manage fragrances, stock, and
            incoming customer orders.
          </p>

          {authError && (
            <div className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-300">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium opacity-80">Admin Email</label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@aurascent.ng"
                className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium opacity-80">Password</label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="w-full rounded-xl bg-[#d49a45] py-3 text-xs font-bold uppercase tracking-widest text-[#160e09] shadow-md shadow-[#d49a45]/20 transition hover:bg-[#e2ac5c] disabled:opacity-60"
            >
              {signingIn ? 'Signing In...' : 'Sign In to Admin Portal'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b47b38] dark:text-[#d49a45]">
            Parfumerie Control Center
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold">Admin Portal</h1>
          <p className="mt-1 text-xs opacity-65">Signed in as {session.user?.email}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="self-start rounded-full border border-[#d49a45]/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#b47b38] transition hover:bg-[#d49a45] hover:text-[#160e09] dark:text-[#d49a45]"
        >
          Sign Out
        </button>
      </div>

      {feedback && (
        <div className="mt-4 rounded-xl border border-[#d49a45]/40 bg-[#d49a45]/15 px-4 py-3 text-xs">
          {feedback}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleCreate}
          className="space-y-3.5 rounded-2xl border border-[#d49a45]/25 bg-white p-6 dark:bg-[#1f140d]"
        >
          <h2 className="font-serif text-xl font-semibold">Add New Perfume</h2>
          <input
            type="text"
            required
            placeholder="Perfume Name (e.g. Royal Amber Oud)"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#d49a45]"
          />
          <div className="grid grid-cols-3 gap-2.5">
            <select
              value={form.size}
              onChange={(e) => setForm({ ...form, size: e.target.value })}
              className="w-full rounded-xl border border-[#d49a45]/30 bg-[#faf6f0] px-3 py-2 text-sm outline-none focus:border-[#d49a45] dark:bg-[#160e09]"
            >
              <option value="15ml">15ml</option>
              <option value="30ml">30ml</option>
              <option value="50ml">50ml</option>
              <option value="100ml">100ml</option>
            </select>
            <input
              type="number"
              required
              placeholder="Price (₦)"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-3 py-2 text-sm outline-none focus:border-[#d49a45]"
            />
            <input
              type="number"
              required
              placeholder="Stock"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-3 py-2 text-sm outline-none focus:border-[#d49a45]"
            />
          </div>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-xl border border-[#d49a45]/30 bg-[#faf6f0] px-3.5 py-2 text-sm outline-none focus:border-[#d49a45] dark:bg-[#160e09]"
          >
            <option value="Oud & Woody">Oud &amp; Woody</option>
            <option value="Amber & Vanilla">Amber &amp; Vanilla</option>
            <option value="Floral & Velvet">Floral &amp; Velvet</option>
            <option value="Citrus & Fresh">Citrus &amp; Fresh</option>
          </select>
          <input
            type="text"
            placeholder="Notes (e.g. Oud, Saffron, Vanilla)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#d49a45]"
          />
          <input
            type="url"
            placeholder="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#d49a45]"
          />
          <textarea
            rows="2"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#d49a45]"
          />
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-[#d49a45] py-3 text-xs font-bold uppercase tracking-wider text-[#160e09]"
          >
            {saving ? 'Saving...' : 'Publish Fragrance'}
          </button>
        </form>

        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-[#d49a45]/25 bg-white p-6 dark:bg-[#1f140d]">
            <h2 className="mb-4 font-serif text-xl font-semibold">
              Catalog ({fragrances.length} Fragrances)
            </h2>
            <div className="max-h-96 divide-y divide-[#d49a45]/15 overflow-y-auto pr-2">
              {fragrances.map((item) => {
                const sizeSummary = item.volumes?.length
                  ? item.volumes.map((v) => v.size).join(' / ')
                  : 'Standard';
                return (
                  <div key={item.id} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                      <div>
                        <p className="font-serif text-base font-semibold">{item.name}</p>
                        <p className="text-xs opacity-65">
                          {item.category} · {formatNaira(item.price)} ({sizeSummary})
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="rounded-lg border border-red-400/40 px-3 py-1 text-xs text-red-500 hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#d49a45]/25 bg-white p-6 dark:bg-[#1f140d]">
            <h2 className="mb-3 font-serif text-xl font-semibold">
              Recent Customer Orders ({orders.length})
            </h2>
            {orders.length === 0 ? (
              <p className="text-xs opacity-65">
                No Supabase orders recorded yet. Orders placed via WhatsApp/Telegram checkout appear here automatically.
              </p>
            ) : (
              <div className="divide-y divide-[#d49a45]/15">
                {orders.map((o) => (
                  <div key={o.id} className="flex items-center justify-between py-3 text-xs">
                    <div>
                      <p className="font-semibold">{o.customer_name}</p>
                      <p className="opacity-65">
                        {o.channel} · {o.delivery_address || 'Pickup'}
                      </p>
                    </div>
                    <span className="font-bold text-[#d49a45]">{formatNaira(o.total_amount)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}