import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  addItem: (fragrance, selectedVolume) => {
    const size = selectedVolume?.size || '50ml';
    const unitPrice =
      selectedVolume?.price ??
      Math.round(fragrance.price * (selectedVolume?.multiplier || 1));
    const key = `${fragrance.id}-${size}`;

    set((state) => {
      const existing = state.items.find((i) => i.key === key);
      if (existing) {
        return {
          isOpen: true,
          items: state.items.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return {
        isOpen: true,
        items: [
          ...state.items,
          {
            key,
            id: fragrance.id,
            name: fragrance.name,
            size,
            price: unitPrice,
            image: fragrance.image,
            quantity: 1,
          },
        ],
      };
    });
  },

  updateQuantity: (key, qty) => {
    if (qty <= 0) {
      set((state) => ({ items: state.items.filter((i) => i.key !== key) }));
      return;
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.key === key ? { ...i, quantity: qty } : i
      ),
    }));
  },

  removeItem: (key) =>
    set((state) => ({ items: state.items.filter((i) => i.key !== key) })),

  clearCart: () => set({ items: [] }),

  getSubtotal: () =>
    get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),

  getTotalCount: () =>
    get().items.reduce((sum, item) => sum + item.quantity, 0),
}));