import { create } from 'zustand';
import { getCart, addToCart, updateCartItem, removeFromCart } from '../services/api';

const useCartStore = create((set, get) => ({
  items: [],
  isSyncing: false,
  isInitialized: false,

  // 1. Initialize Cart from Backend
  initCart: async () => {
    try {
      set({ isSyncing: true });
      const cartData = await getCart();
      
      // Map the backend structure to our frontend UI expectations based on actual API response:
      // { itemId, productId, productName, quantity, itemTotal }
      const items = cartData?.items || [];
      const formattedItems = items.map(item => ({
        id: item.productId,        // UI uses this to match products
        name: item.productName,
        price: item.quantity > 0 ? item.itemTotal / item.quantity : 0, // Derive unit price
        quantity: item.quantity,
        cartItemId: item.itemId    // UI uses this for PUT/DELETE requests
      }));

      // Store the exact backend metrics in case we need them
      set({ 
        items: formattedItems, 
        cartId: cartData.cartId,
        backendSubTotal: cartData.subTotal,
        backendUniqueItems: cartData.uniqueItems,
        isInitialized: true, 
        isSyncing: false 
      });
    } catch (error) {
      console.error("Failed to fetch cart from server:", error);
      // Even if it fails, mark initialized to prevent infinite loading spinners, but keep items empty
      set({ items: [], isInitialized: true, isSyncing: false });
    }
  },

  // 2. Add Item (Optimistic Update)
  addItem: async (product, quantity = 1) => {
    if (product.stock <= 0) return { success: false, message: 'outOfStock' };

    const previousItems = [...get().items];
    const existing = previousItems.find((item) => item.id === product.id);
    const currentQty = existing?.quantity || 0;
    const newQty = currentQty + quantity;

    if (newQty > product.stock) {
      return { success: false, message: 'exceedsStock', availableStock: product.stock };
    }

    // --- OPTIMISTIC UI UPDATE ---
    // Update the UI state instantly, 0ms latency for the user
    if (existing) {
      set({
        items: previousItems.map((item) =>
          item.id === product.id ? { ...item, quantity: newQty } : item
        ),
      });
    } else {
      set({ items: [...previousItems, { ...product, quantity }] });
    }

    // --- BACKGROUND API SYNC ---
    try {
      if (existing) {
        // If it already exists, it's actually an update, so use cartItemId!
        const idToUpdate = existing.cartItemId || product.id; // Fallback just in case
        await updateCartItem(idToUpdate, newQty);
      } else {
        // Fire API call silently in the background
        await addToCart({ productId: product.id, quantity });
        
        // After successfully adding a brand new item, we need the backend's generated `itemId`
        // so that future quantity updates/deletes work. We can silently resync the cart.
        get().initCart();
      }
      return { success: true };
    } catch (error) {
      // ROLLBACK: If the server rejects it (e.g., race condition where item went out of stock)
      console.error("Failed to add to backend cart, rolling back:", error);
      set({ items: previousItems }); // Instantly revert UI to previous correct state
      return { success: false, message: 'apiError' };
    }
  },

  // 3. Remove Item
  removeItem: async (productId) => {
    const previousItems = [...get().items];
    const itemToRemove = previousItems.find(item => item.id === productId);
    
    // Optimistic Update
    set({ items: previousItems.filter((item) => item.id !== productId) });

    try {
      // Use the specific cartItemId if your backend requires it for deletion, else use productId
      const idToDelete = itemToRemove?.cartItemId || productId;
      await removeFromCart(idToDelete);
    } catch (error) {
      // Rollback
      console.error("Failed to remove from backend, rolling back:", error);
      set({ items: previousItems });
    }
  },

  // 4. Update Quantity
  updateQuantity: async (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return { success: true };
    }

    const previousItems = [...get().items];
    const item = previousItems.find((i) => i.id === productId);
    if (!item) return { success: false, message: 'itemNotFound' };

    if (quantity > (item.stock || Infinity)) {
      return { success: false, message: 'exceedsStock', availableStock: item.stock };
    }

    // Optimistic Update
    set({
      items: previousItems.map((i) => (i.id === productId ? { ...i, quantity } : i)),
    });

    try {
      // We must pass the actual cartItemId (itemId from backend) to update it
      const idToUpdate = item.cartItemId;
      if (!idToUpdate) {
        // Edge case: cartItemId hasn't synced from backend yet, trigger sync
        get().initCart();
        return { success: true };
      }
      await updateCartItem(idToUpdate, quantity);
      return { success: true };
    } catch (error) {
      // Rollback
      console.error("Failed to update backend quantity, rolling back:", error);
      set({ items: previousItems });
      return { success: false, message: 'apiError' };
    }
  },

  // Increase/Decrease Helpers
  incrementQuantity: (productId) => {
    const item = get().items.find((i) => i.id === productId);
    if (item && item.quantity < (item.stock || Infinity)) {
      return get().updateQuantity(productId, item.quantity + 1);
    }
    return { success: false };
  },
  decrementQuantity: (productId) => {
    const item = get().items.find((i) => i.id === productId);
    if (item) {
      return get().updateQuantity(productId, item.quantity - 1);
    }
    return { success: false };
  },

  // Clear Cart locally (e.g. after successful checkout)
  clearCart: async () => {
    set({ items: [] });
  },

  // Helpers for UI
  getTotal: () => get().items.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0),
  getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
  isInCart: (productId) => get().items.some((item) => item.id === productId),
  getItemQuantity: (productId) => get().items.find((item) => item.id === productId)?.quantity || 0,
  
  // Clean up when user logs out
  resetCart: () => set({ 
    items: [], 
    isInitialized: true, 
    cartId: null, 
    backendSubTotal: 0, 
    backendUniqueItems: 0 
  })
}));

// Expose the store to the window object for easy debugging in the browser console
if (typeof window !== 'undefined') {
  window.cartStore = useCartStore;
}

export default useCartStore;
