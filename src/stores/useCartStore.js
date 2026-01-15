import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      // Add item to cart (or increase quantity if exists)
      // Returns { success: boolean, message?: string }
      addItem: (product, quantity = 1) => {
        // Check if product is out of stock
        if (product.stock <= 0) {
          return { success: false, message: 'outOfStock' };
        }

        const items = get().items;
        const existing = items.find((item) => item.id === product.id);
        const currentQty = existing?.quantity || 0;
        const newQty = currentQty + quantity;

        // Check if requested quantity exceeds stock
        if (newQty > product.stock) {
          return { success: false, message: 'exceedsStock', availableStock: product.stock };
        }

        if (existing) {
          set({
            items: items.map((item) =>
              item.id === product.id
                ? { ...item, quantity: newQty, stock: product.stock }
                : item
            ),
          });
        } else {
          set({
            items: [...items, { ...product, quantity }],
          });
        }

        return { success: true };
      },

      // Remove item from cart
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),

      // Update item quantity with stock validation
      // Returns { success: boolean, message?: string }
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return { success: true };
        }

        const item = get().items.find((item) => item.id === productId);
        if (!item) return { success: false, message: 'itemNotFound' };

        // Check stock limit
        if (quantity > (item.stock || Infinity)) {
          return { success: false, message: 'exceedsStock', availableStock: item.stock };
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          ),
        }));

        return { success: true };
      },

      // Increase quantity by 1 with stock check
      // Returns { success: boolean, message?: string }
      incrementQuantity: (productId) => {
        const item = get().items.find((item) => item.id === productId);
        if (item) {
          // Check if incrementing would exceed stock
          if (item.quantity >= (item.stock || Infinity)) {
            return { success: false, message: 'exceedsStock', availableStock: item.stock };
          }
          return get().updateQuantity(productId, item.quantity + 1);
        }
        return { success: false, message: 'itemNotFound' };
      },

      // Decrease quantity by 1
      decrementQuantity: (productId) => {
        const item = get().items.find((item) => item.id === productId);
        if (item) {
          return get().updateQuantity(productId, item.quantity - 1);
        }
        return { success: false, message: 'itemNotFound' };
      },

      // Clear entire cart
      clearCart: () => set({ items: [] }),

      // Get cart total price
      getTotal: () => {
        return get().items.reduce(
          (sum, item) => sum + (item.price || 0) * item.quantity,
          0
        );
      },

      // Get total item count
      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      // Check if item is in cart
      isInCart: (productId) => {
        return get().items.some((item) => item.id === productId);
      },

      // Get item quantity in cart
      getItemQuantity: (productId) => {
        const item = get().items.find((item) => item.id === productId);
        return item?.quantity || 0;
      },

      // Check if can add more of an item
      canAddMore: (productId, stock) => {
        const currentQty = get().getItemQuantity(productId);
        return currentQty < stock;
      },
    }),
    {
      name: 'agroshop-cart', // localStorage key
    }
  )
);

export default useCartStore;
