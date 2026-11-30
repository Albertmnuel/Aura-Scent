import { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { supabase, formatNaira } from '../lib/supabase';

const WHATSAPP_NUMBER = '2349031413117';
const TELEGRAM_USERNAME = 'deraboy9';

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clearCart, getSubtotal } =
    useCartStore();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = getSubtotal();

  const buildOrderMessage = () => {
    const lines = items.map(
      (i, idx) =>
        `${idx + 1}. ${i.name} (${i.size}) x${i.quantity} — ${formatNaira(i.price * i.quantity)}`
    );
    return [
      `*NEW AURA SCENT ORDER*`,
      `Customer: ${customerName || 'Guest'}`,
      customerPhone ? `Phone: ${customerPhone}` : null,
      deliveryAddress ? `Address: ${deliveryAddress}` : null,
      ``,
      ...lines,
      ``,
      `*Total: ${formatNaira(subtotal)}*`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCheckout = async (channel) => {
    if (!items.length) return;
    if (!customerName.trim()) {
      setStatusMessage('Please enter your name before placing your order.');
      return;
    }

    setSubmitting(true);
    setStatusMessage('');

    if (supabase) {
      await supabase.from('orders').insert([
        {
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim() || null,
          delivery_address: deliveryAddress.trim() || null,
          channel,
          items,
          total_amount: subtotal,
          status: 'pending',
        },
      ]);
    }

    const encoded = encodeURIComponent(buildOrderMessage());
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (channel === 'Telegram') {
      const url = `https://t.me/${TELEGRAM_USERNAME}?text=${encoded}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (isMobile) {
      // Triggers the native WhatsApp app directly on Android & iOS
      window.location.href = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encoded}`;
    } else {
      // Opens WhatsApp Web / Desktop app on laptops & PCs
      window.open(
        `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`,
        '_blank',
        'noopener,noreferrer'
      );
    }

    setSubmitting(false);
    setStatusMessage(`Order saved! Opening ${channel} checkout...`);
    clearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#d49a45]/25 bg-[#faf6f0] text-[#1f140d] shadow-2xl dark:bg-[#160e09] dark:text-[#f8f3ec]">
        <div className="flex items-center justify-between border-b border-[#d49a45]/20 px-6 py-4">
          <h2 className="font-serif text-2xl">Your Scent Bag</h2>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full border border-[#d49a45]/35 px-3.5 py-1 text-xs font-medium hover:bg-[#d49a45]/10"
          >
            Close
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {statusMessage && (
            <div className="rounded-xl border border-[#d49a45]/40 bg-[#d49a45]/15 p-3.5 text-xs">
              {statusMessage}
            </div>
          )}

          {items.length === 0 ? (
            <div className="py-16 text-center text-sm opacity-65">
              Your bag is empty. Explore our 33 signature scents to begin.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 rounded-2xl border border-[#d49a45]/20 bg-white p-3.5 dark:bg-[#1f140d]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 rounded-xl object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-base font-semibold">{item.name}</h3>
                      <p className="text-xs opacity-65">
                        {item.size} · {formatNaira(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      className="text-xs opacity-50 hover:text-red-500"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-[#d49a45]/30">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        className="px-2.5 py-1 text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="px-2.5 py-1 text-xs">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        className="px-2.5 py-1 text-xs font-bold"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-[#b47b38] dark:text-[#d49a45]">
                      {formatNaira(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#d49a45]/20 bg-[#f2eadf] px-6 py-5 dark:bg-[#1f140d]">
          <div className="mb-4 flex items-center justify-between text-base font-bold">
            <span>Subtotal</span>
            <span className="text-[#b47b38] dark:text-[#d49a45]">{formatNaira(subtotal)}</span>
          </div>

          {items.length > 0 && (
            <div className="space-y-2.5">
              <input
                type="text"
                placeholder="Your full name *"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-xl border border-[#d49a45]/30 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#d49a45] dark:bg-[#160e09]"
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full rounded-xl border border-[#d49a45]/30 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#d49a45] dark:bg-[#160e09]"
              />
              <input
                type="text"
                placeholder="Delivery city / address (e.g. Lekki, Lagos)"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full rounded-xl border border-[#d49a45]/30 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#d49a45] dark:bg-[#160e09]"
              />

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleCheckout('WhatsApp')}
                  className="rounded-xl bg-[#25D366] py-3 text-xs font-bold uppercase tracking-wider text-[#0c1f12] transition hover:opacity-90"
                >
                  WhatsApp Order
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleCheckout('Telegram')}
                  className="rounded-xl bg-[#24A1DE] py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
                >
                  Telegram Order
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}