"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useStore, Coupon } from "./StoreContext";

export interface CartItem {
  id: string; // composed of "productId-size-colorHex"
  productId: string;
  name: string;
  price: number; // based on qty, check if wholesale price applies
  quantity: number;
  size: string;
  color: { name: string; hex: string };
  image: string;
}

interface CartContextType {
  cart: CartItem[];
  wishlist: string[]; // array of product IDs
  activeCoupon: Coupon | null;
  couponError: string | null;
  isLoaded: boolean;
  addToCart: (productId: string, name: string, quantity: number, size: string, color: { name: string; hex: string }, image: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  applyCouponCode: (code: string) => boolean;
  removeCouponCode: () => void;
  getCartSummary: () => {
    subtotal: number;
    discount: number;
    shipping: number;
    tax: number;
    total: number;
    isWholesaleApplicable: boolean;
  };
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { products, coupons } = useStore();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on client mount
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("lwf_cart");
      const storedWishlist = localStorage.getItem("lwf_wishlist");
      const storedCoupon = localStorage.getItem("lwf_active_coupon");

      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
      if (storedCoupon) setActiveCoupon(JSON.parse(storedCoupon));
    } catch (e) {
      console.error("Failed to load cart/wishlist from storage", e);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("lwf_cart", JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("lwf_wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      if (activeCoupon) {
        localStorage.setItem("lwf_active_coupon", JSON.stringify(activeCoupon));
      } else {
        localStorage.removeItem("lwf_active_coupon");
      }
    }
  }, [activeCoupon, isLoaded]);

  const addToCart = (
    productId: string,
    name: string,
    quantity: number,
    size: string,
    color: { name: string; hex: string },
    image: string
  ) => {
    const itemKey = `${productId}-${size}-${color.hex.replace("#", "")}`;

    // Find if wholesale price or retail price applies
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === itemKey);
      let updatedCart = [...prev];

      if (existingIdx > -1) {
        // Increment quantity
        const newQty = updatedCart[existingIdx].quantity + quantity;
        updatedCart[existingIdx] = {
          ...updatedCart[existingIdx],
          quantity: newQty
        };
      } else {
        // Add new item line
        updatedCart.push({
          id: itemKey,
          productId,
          name,
          price: product.price, // start with retail price, we evaluate final price dynamically
          quantity,
          size,
          color,
          image
        });
      }

      // Re-evaluate prices for all items of this productId to check wholesale thresholds
      const totalQtyForProduct = updatedCart
        .filter((item) => item.productId === productId)
        .reduce((sum, item) => sum + item.quantity, 0);

      const appliesWholesale = totalQtyForProduct >= product.wholesaleMinQty;

      return updatedCart.map((item) => {
        if (item.productId === productId) {
          return {
            ...item,
            price: appliesWholesale ? product.wholesalePrice : product.price
          };
        }
        return item;
      });
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => {
      const filtered = prev.filter((item) => item.id !== cartItemId);
      // Recheck wholesale tiers for the remaining items
      const updatedCart = [...filtered];
      // Gather unique productIds in cart
      const uniqueProductIds = Array.from(new Set(updatedCart.map((item) => item.productId)));

      return updatedCart.map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return item;

        const totalQtyForProduct = updatedCart
          .filter((i) => i.productId === item.productId)
          .reduce((sum, i) => sum + i.quantity, 0);

        const appliesWholesale = totalQtyForProduct >= product.wholesaleMinQty;

        return {
          ...item,
          price: appliesWholesale ? product.wholesalePrice : product.price
        };
      });
    });
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }

    setCart((prev) => {
      let updatedCart = prev.map((item) =>
        item.id === cartItemId ? { ...item, quantity } : item
      );

      // Re-evaluate wholesale prices
      const targetItem = prev.find((item) => item.id === cartItemId);
      if (!targetItem) return prev;

      const { productId } = targetItem;
      const product = products.find((p) => p.id === productId);
      if (!product) return prev;

      const totalQtyForProduct = updatedCart
        .filter((item) => item.productId === productId)
        .reduce((sum, item) => sum + item.quantity, 0);

      const appliesWholesale = totalQtyForProduct >= product.wholesaleMinQty;

      return updatedCart.map((item) => {
        if (item.productId === productId) {
          return {
            ...item,
            price: appliesWholesale ? product.wholesalePrice : product.price
          };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCart([]);
    setActiveCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  const applyCouponCode = (code: string): boolean => {
    setCouponError(null);
    const codeClean = code.trim().toUpperCase();
    const coupon = coupons.find((c) => c.code === codeClean);

    if (!coupon) {
      setCouponError("Invalid coupon code.");
      return false;
    }

    const { subtotal } = getCartSummary();
    if (coupon.minOrderVal && subtotal < coupon.minOrderVal) {
      setCouponError(`Min. order value of ₹${coupon.minOrderVal} required to apply this coupon.`);
      return false;
    }

    setActiveCoupon(coupon);
    return true;
  };

  const removeCouponCode = () => {
    setActiveCoupon(null);
    setCouponError(null);
  };

  const getCartSummary = () => {
    // 1. Calculate raw subtotal based on dynamic item prices (adjusted for wholesale tiers)
    let subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // 2. Check if wholesale pricing was applied to any item
    let isWholesaleApplicable = false;
    cart.forEach((item) => {
      const p = products.find((prod) => prod.id === item.productId);
      if (p && item.price === p.wholesalePrice) {
        isWholesaleApplicable = true;
      }
    });

    // 3. Discount calculation
    let discount = 0;
    if (activeCoupon) {
      if (activeCoupon.discountType === "PERCENT") {
        discount = (subtotal * activeCoupon.value) / 100;
      } else {
        discount = activeCoupon.value;
      }
    }

    // Ensure discount is not larger than subtotal
    if (discount > subtotal) discount = subtotal;

    // 4. Shipping Calculation: Free above ₹2000, else ₹150 flat shipping
    let shipping = subtotal > 0 && subtotal - discount >= 2000 ? 0 : subtotal === 0 ? 0 : 150;

    // 5. Tax (12% standard GST on garments) calculated after discount
    let taxableAmount = subtotal - discount;
    let tax = taxableAmount > 0 ? Math.round(taxableAmount * 0.12 * 100) / 100 : 0;

    // 6. Total
    let total = taxableAmount + shipping + tax;

    return {
      subtotal,
      discount,
      shipping,
      tax,
      total,
      isWholesaleApplicable
    };
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        activeCoupon,
        couponError,
        isLoaded,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        applyCouponCode,
        removeCouponCode,
        getCartSummary
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
