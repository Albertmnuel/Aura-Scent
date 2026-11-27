import { useState } from 'react';

const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_URL || 'https://formspree.io/f/YOUR_FORMSPREE_ID';
const FEEDBACK_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_FEEDBACK_URL || FORMSPREE_ENDPOINT;

async function postToFormspree(endpoint, payload) {
  if (!endpoint || endpoint.includes('YOUR_FORMSPREE_ID')) {
    throw new Error(
      'Formspree endpoint is not configured yet. Set VITE_FORMSPREE_URL in your .env file.'
    );
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg =
      data?.errors?.map((e) => e.message).join(', ') ||
      'Unable to submit form right now. Please try again.';
    throw new Error(errMsg);
  }

  return data;
}

export function ServicesPage() {
  const [selectedService, setSelectedService] = useState('Bespoke Scent Consultation');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const services = [
    {
      tag: 'Private Session',
      title: 'Bespoke Scent Consultation',
      price: '₦15,000',
      duration: '45 Mins · In-Studio or Virtual',
      desc: 'One-on-one olfactory profiling to match your skin chemistry, daily climate, and wardrobe with a signature daytime and evening rotation.',
      perks: [
        '3 complimentary 3ml skin-test vials included',
        'Fee 100% credited toward any 50ml or 100ml bottle',
        'Custom fragrance layering blueprint',
      ],
    },
    {
      tag: 'Weddings & Galas',
      title: 'Luxury Event & Wedding Souvenirs',
      price: 'From ₦250,000',
      duration: 'Minimum 30 Guests · 2 Weeks Notice',
      desc: 'Custom-labeled 15ml and 30ml extrait keepsakes finished with gold-foil monograms and velvet presentation pouches for your guests.',
      perks: [
        'Choice of up to 3 signature scents for bride & groom',
        'Custom crest, date & couple initials on every bottle',
        'Nationwide insured delivery to your event planner',
      ],
    },
    {
      tag: 'Executive Gifting',
      title: 'Corporate & VIP Coffrets',
      price: 'Custom Quote',
      duration: '10 to 500+ Boxes',
      desc: 'Curated luxury discovery sets and full-size presentation boxes tailored for executive appreciation, client milestones, and festive gifting.',
      perks: [
        'Embossed rigid magnetic gift boxes',
        'Personalized handwritten or printed note cards',
        'Dedicated account manager & bulk tiered pricing',
      ],
    },
  ];

  const handleBooking = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });

    try {
      await postToFormspree(FORMSPREE_ENDPOINT, {
        _subject: `Aura Scent Service Request — ${selectedService}`,
        form_type: 'Service Booking',
        service: selectedService,
        name: clientName.trim(),
        phone: clientPhone.trim(),
        preferred_date: preferredDate || 'Not specified',
        notes: notes.trim(),
      });

      setStatus({
        type: 'success',
        text: `Your reservation request for "${selectedService}" has been sent. Our concierge will message you within 2 hours to confirm your slot.`,
      });
      setClientName('');
      setClientPhone('');
      setPreferredDate('');
      setNotes('');
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b47b38] dark:text-[#d49a45]">
          Tailored Olfactory Experiences
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
          Bespoke Parfumerie Services
        </h1>
        <p className="mt-4 text-sm leading-relaxed opacity-80 sm:text-base">
          Beyond our signature collection, Aura Scent partners with individuals, couples, and
          brands to craft unforgettable olfactory moments—from personal signature discovery to
          custom-monogrammed event souvenirs.
        </p>
      </div>

      {/* 3 Service Tier Cards */}
      <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="flex flex-col justify-between rounded-3xl border border-[#d49a45]/25 bg-white p-7 shadow-sm dark:bg-[#1f140d]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#d49a45]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#b47b38] dark:text-[#d49a45]">
                  {s.tag}
                </span>
                <span className="text-sm font-bold text-[#b47b38] dark:text-[#d49a45]">
                  {s.price}
                </span>
              </div>
              <h2 className="mt-4 font-serif text-2xl font-semibold">{s.title}</h2>
              <p className="mt-1 text-xs opacity-60">{s.duration}</p>
              <p className="mt-4 text-sm leading-relaxed opacity-80">{s.desc}</p>

              <ul className="mt-5 space-y-2 border-t border-[#d49a45]/15 pt-4 text-xs opacity-85">
                {s.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2">
                    <span className="text-[#d49a45]">✦</span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedService(s.title);
                document.getElementById('service-booking-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-7 w-full rounded-xl bg-[#d49a45] py-3 text-xs font-bold uppercase tracking-wider text-[#160e09] transition hover:bg-[#e2ac5c]"
            >
              Select &amp; Book
            </button>
          </div>
        ))}
      </div>

      {/* 3-Step Process Strip */}
      <div className="mt-16 rounded-3xl border border-[#d49a45]/20 bg-[#f4ece0]/80 p-8 sm:p-10 dark:bg-[#1f140d]">
        <h2 className="font-serif text-2xl font-bold sm:text-3xl">How Our Concierge Process Works</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            ['01 · Olfactory Discovery', 'Share your occasion, preferred note families (oud, vanilla, floral, citrus), and budget.'],
            ['02 · Sample & Label Approval', 'Test curated decants on skin and approve custom bottle typography or gift packaging.'],
            ['03 · Hand-Blending & Dispatch', 'Each batch is freshly macerated, sealed, and dispatched on schedule to your doorstep.'],
          ].map(([step, text]) => (
            <div key={step} className="rounded-2xl border border-[#d49a45]/20 bg-white/80 p-5 dark:bg-[#160e09]">
              <p className="font-serif text-lg font-bold text-[#b47b38] dark:text-[#d49a45]">{step}</p>
              <p className="mt-2 text-xs leading-relaxed opacity-80">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Service Reservation Form */}
      <div
        id="service-booking-form"
        className="mt-16 grid grid-cols-1 gap-8 rounded-3xl border border-[#d49a45]/25 bg-white p-8 lg:grid-cols-12 dark:bg-[#1f140d]"
      >
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b47b38] dark:text-[#d49a45]">
            Reserve Your Date
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold">Request a Service Proposal</h2>
          <p className="mt-3 text-sm leading-relaxed opacity-75">
            Planning a wedding, corporate launch, or private consultation? Lock in your preferred
            date and our lead perfumer will prepare a tailored quote.
          </p>
        </div>

        <form onSubmit={handleBooking} className="space-y-4 lg:col-span-7">
          {status.text && (
            <div
              className={`rounded-xl border p-3.5 text-xs ${
                status.type === 'success'
                  ? 'border-[#d49a45]/40 bg-[#d49a45]/15'
                  : 'border-red-500/40 bg-red-500/15 text-red-600 dark:text-red-300'
              }`}
            >
              {status.text}
            </div>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Your Name / Organization *"
              className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
            />
            <input
              type="tel"
              required
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="WhatsApp / Phone Number *"
              className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full rounded-xl border border-[#d49a45]/30 bg-[#faf6f0] px-4 py-2.5 text-sm outline-none focus:border-[#d49a45] dark:bg-[#160e09]"
            >
              <option value="Bespoke Scent Consultation">Bespoke Scent Consultation</option>
              <option value="Luxury Event & Wedding Souvenirs">Luxury Event &amp; Wedding Souvenirs</option>
              <option value="Corporate & VIP Coffrets">Corporate &amp; VIP Coffrets</option>
            </select>
            <input
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
            />
          </div>
          <textarea
            rows="3"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Estimated guest count, preferred scents, or custom engraving notes..."
            className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
          />
          <button
            type="submit"
            disabled={sending}
            className="rounded-xl bg-[#d49a45] px-8 py-3 text-xs font-bold uppercase tracking-widest text-[#160e09] transition hover:bg-[#e2ac5c] disabled:opacity-50"
          >
            {sending ? 'Submitting...' : 'Submit Service Request'}
          </button>
        </form>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
      {/* Story Split */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b47b38] dark:text-[#d49a45]">
            Our Heritage &amp; Craft
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Formulated for Presence, Built for Warm Climates
          </h1>
          <p className="mt-5 text-sm leading-relaxed opacity-80 sm:text-base">
            Aura Scent Parfumerie was born from a simple frustration: too many designer fragrances
            fade within two hours in tropical heat. We set out to compose and curate high-oil-concentration
            extraits that bloom richly on warm skin and hold their character from morning boardrooms
            to midnight dinners.
          </p>
          <p className="mt-4 text-sm leading-relaxed opacity-80 sm:text-base">
            Every bottle in our collection—whether smoked oud, creamy sandalwood, or sweet vanilla
            and gourmand blends—is selected for depth and offered in decants and full bottles so you
            can experience luxury on your own terms.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-[#d49a45]/30 bg-[#24160e] p-3 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85"
              alt="Aura Scent Craftsmanship"
              className="h-80 w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['30% Extrait Oil', 'High perfume concentration engineered for 12–16 hours of longevity'],
          ['Curated Archive', 'Balanced across Oud, Amber, Floral & Fresh olfactory families'],
          ['Hand-Decanted', 'Precision-sealed travel atomizers filled fresh to order'],
          ['48hr Dispatch', 'Same-day Lagos riders & tracked nationwide courier delivery'],
        ].map(([title, sub]) => (
          <div
            key={title}
            className="rounded-2xl border border-[#d49a45]/25 bg-white p-6 dark:bg-[#1f140d]"
          >
            <h3 className="font-serif text-2xl font-bold text-[#b47b38] dark:text-[#d49a45]">
              {title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed opacity-75">{sub}</p>
          </div>
        ))}
      </div>

      {/* Three Pillars */}
      <div className="mt-14 rounded-3xl border border-[#d49a45]/20 bg-[#f4ece0]/80 p-8 sm:p-10 dark:bg-[#1f140d]">
        <h2 className="font-serif text-3xl font-bold">The Three Pillars of Aura Scent</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            [
              'Raw Botanical Integrity',
              'We source rich ouds, warm vanillas, and vibrant botanicals crafted to perform in everyday weather.',
            ],
            [
              'Accessible Discovery',
              'Travel decants let fragrance lovers test scents on their own skin before committing to a full bottle.',
            ],
            [
              'Unmistakable Sillage',
              'Every formula is balanced between intimate skin warmth and an inviting scent trail that turns heads effortlessly.',
            ],
          ].map(([heading, body]) => (
            <div key={heading} className="rounded-2xl border border-[#d49a45]/20 bg-white/80 p-5 dark:bg-[#160e09]">
              <h3 className="font-serif text-xl font-semibold text-[#b47b38] dark:text-[#d49a45]">
                {heading}
              </h3>
              <p className="mt-2 text-xs leading-relaxed opacity-80">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FeedbackPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [fragrancePurchased, setFragrancePurchased] = useState('');
  const [rating, setRating] = useState('5');
  const [feedbackText, setFeedbackText] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });

    try {
      await postToFormspree(FEEDBACK_ENDPOINT, {
        _subject: `Aura Scent Feedback (${rating}★) — ${name.trim() || 'Customer'}`,
        form_type: 'Customer Feedback',
        name: name.trim(),
        email: email.trim() || 'Not provided',
        fragrance: fragrancePurchased.trim() || 'General Store Feedback',
        rating: `${rating} / 5`,
        feedback: feedbackText.trim(),
      });

      setStatus({
        type: 'success',
        text: 'Thank you for your feedback! Your review helps us refine our scents and service.',
      });
      setName('');
      setEmail('');
      setFragrancePurchased('');
      setRating('5');
      setFeedbackText('');
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b47b38] dark:text-[#d49a45]">
          Client Impressions
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">Share Your Feedback</h1>
        <p className="mt-3 text-sm leading-relaxed opacity-80 sm:text-base">
          Tried one of our bottles or decants? Let us know how it performed on your skin, how the
          delivery went, or what fragrances you want to see next.
        </p>
      </div>

      <form
        onSubmit={handleFeedbackSubmit}
        className="mt-10 space-y-4 rounded-3xl border border-[#d49a45]/25 bg-white p-7 sm:p-8 dark:bg-[#1f140d]"
      >
        {status.text && (
          <div
            className={`rounded-xl border p-3.5 text-xs ${
              status.type === 'success'
                ? 'border-[#d49a45]/40 bg-[#d49a45]/15'
                : 'border-red-500/40 bg-red-500/15 text-red-600 dark:text-red-300'
            }`}
          >
            {status.text}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name *"
            className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
          />
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address (optional)"
            className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            name="fragrance"
            value={fragrancePurchased}
            onChange={(e) => setFragrancePurchased(e.target.value)}
            placeholder="Fragrance / Bottle Tried (e.g. Khamrah)"
            className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
          />
          <select
            name="rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full rounded-xl border border-[#d49a45]/30 bg-[#faf6f0] px-4 py-2.5 text-sm outline-none focus:border-[#d49a45] dark:bg-[#160e09]"
          >
            <option value="5">5 ★ — Exceptional</option>
            <option value="4">4 ★ — Great</option>
            <option value="3">3 ★ — Good</option>
            <option value="2">2 ★ — Fair</option>
            <option value="1">1 ★ — Needs Improvement</option>
          </select>
        </div>

        <textarea
          name="feedback"
          rows="4"
          required
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          placeholder="Tell us about longevity, projection, packaging, or delivery..."
          className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
        />

        <button
          type="submit"
          disabled={sending}
          className="rounded-xl bg-[#d49a45] px-8 py-3 text-xs font-bold uppercase tracking-widest text-[#160e09] transition hover:bg-[#e2ac5c] disabled:opacity-50"
        >
          {sending ? 'Sending Feedback...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Scent Recommendation');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg('');

    try {
      await postToFormspree(FORMSPREE_ENDPOINT, {
        _subject: `Aura Scent Contact (${topic}) — ${name.trim()}`,
        form_type: 'Contact Inquiry',
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || 'Not provided',
        topic,
        message: message.trim(),
      });

      setSent(true);
      setName('');
      setEmail('');
      setPhone('');
      setTopic('Scent Recommendation');
      setMessage('');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b47b38] dark:text-[#d49a45]">
          Concierge Desk
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">Contact Aura Scent</h1>
        <p className="mt-3 text-sm leading-relaxed opacity-80 sm:text-base">
          Need help picking a signature scent, tracking an interstate order, or arranging custom
          event gifting? Reach out directly—our fragrance specialists reply within 2 hours.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Boutique Info Cards */}
        <div className="space-y-4 lg:col-span-5">
          {[
            [
              'Flagship Studio',
              'MOUNTAIN TOP UNIVERSITY, OGUNSTATE, Nigeria',
              'Private walk-in scent bar open Monday – Saturday',
            ],
            [
              'Direct WhatsApp & Telephone',
              '+2349031413117',
              'Instant order support & voice-note scent recommendations',
            ],
            [
              'Email & Corporate Desk',
              'ilodubaonyebuchi@gmail.com',
              'For wedding favors, press kits, and wholesale partnerships',
            ],
          ].map(([title, primary, secondary]) => (
            <div
              key={title}
              className="rounded-2xl border border-[#d49a45]/25 bg-white p-6 dark:bg-[#1f140d]"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#b47b38] dark:text-[#d49a45]">
                {title}
              </p>
              <p className="mt-1.5 font-serif text-xl font-semibold">{primary}</p>
              <p className="mt-1 text-xs opacity-70">{secondary}</p>
            </div>
          ))}
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7">
          {sent ? (
            <div className="rounded-3xl border border-[#d49a45]/40 bg-[#d49a45]/15 p-8">
              <h2 className="font-serif text-2xl font-bold">Message Received</h2>
              <p className="mt-2 text-sm opacity-85">
                Thank you for contacting Aura Scent Parfumerie. Our concierge team has received your
                inquiry and will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-5 rounded-xl bg-[#d49a45] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#160e09]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-3xl border border-[#d49a45]/25 bg-white p-7 sm:p-8 dark:bg-[#1f140d]"
            >
              <h2 className="font-serif text-2xl font-semibold">Send a Direct Message</h2>

              {errorMsg && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/15 p-3.5 text-xs text-red-600 dark:text-red-300">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="tel"
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number"
                  className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
                />
                <select
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-[#d49a45]/30 bg-[#faf6f0] px-4 py-2.5 text-sm outline-none focus:border-[#d49a45] dark:bg-[#160e09]"
                >
                  <option value="Scent Recommendation">Scent Recommendation</option>
                  <option value="Order & Delivery Support">Order &amp; Delivery Support</option>
                  <option value="Event / Corporate Gifting">Event / Corporate Gifting</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>
              <textarea
                name="message"
                rows="4"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what scent profile, occasion, or order assistance you need..."
                className="w-full rounded-xl border border-[#d49a45]/30 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-[#d49a45]"
              />
              <button
                type="submit"
                disabled={sending}
                className="rounded-xl bg-[#d49a45] px-8 py-3 text-xs font-bold uppercase tracking-widest text-[#160e09] transition hover:bg-[#e2ac5c] disabled:opacity-50"
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="mt-16">
        <h2 className="font-serif text-3xl font-bold">Frequently Asked Questions</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            [
              'How long do Aura Scent perfumes last?',
              'All our signature blends are formulated at 30% Extrait de Parfum concentration, delivering 12 to 16 hours on skin and over 24 hours on fabric.',
            ],
            [
              'Can I test scents before buying a full bottle?',
              'Yes—selected fragrances in our catalog are available as travel decants so you can test them on your skin first.',
            ],
            [
              'How fast is delivery outside Ogun / Lagos?',
              'Lagos and nearby routes arrive quickly, while interstate orders ship via tracked courier.',
            ],
          ].map(([q, a]) => (
            <div
              key={q}
              className="rounded-2xl border border-[#d49a45]/20 bg-white p-6 dark:bg-[#1f140d]"
            >
              <h3 className="font-serif text-lg font-bold text-[#b47b38] dark:text-[#d49a45]">{q}</h3>
              <p className="mt-2 text-xs leading-relaxed opacity-80">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}