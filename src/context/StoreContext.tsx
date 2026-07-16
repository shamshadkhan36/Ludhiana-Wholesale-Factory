"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { mockProducts, Product } from "@/data/mockProducts";

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  companyName?: string;
  gstin?: string;
  shippingAddress: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number; // GST (12% standard)
  total: number;
  paymentMethod: "COD" | "ONLINE";
  status: "Pending" | "Confirmed" | "Processing" | "Dispatched" | "Delivered" | "Cancelled";
  date: string;
}

export interface Coupon {
  code: string;
  discountType: "PERCENT" | "FIXED";
  value: number;
  minOrderVal?: number;
}

export interface WholesaleLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  gstin?: string;
  quantity: number;
  apparelType: string;
  message: string;
  status: "New" | "Contacted" | "Qualified" | "Closed";
  date: string;
}

interface StoreContextType {
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  leads: WholesaleLead[];
  isLoaded: boolean;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  addLead: (lead: Omit<WholesaleLead, "id" | "status" | "date">) => void;
  updateLeadStatus: (id: string, status: WholesaleLead["status"]) => void;
  addCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const initialCoupons: Coupon[] = [
  { code: "WELCOME10", discountType: "PERCENT", value: 10, minOrderVal: 1000 },
  { code: "BULK50", discountType: "PERCENT", value: 50, minOrderVal: 20000 },
  { code: "FESTIVE20", discountType: "PERCENT", value: 20, minOrderVal: 5000 },
  { code: "LUXURY15", discountType: "PERCENT", value: 15, minOrderVal: 3000 }
];

const initialLeads: WholesaleLead[] = [
  {
    id: "lead-1",
    name: "Amit Singhal",
    email: "amit@lifestylegarments.com",
    phone: "9876543210",
    companyName: "Lifestyle Garments Delhi",
    gstin: "07AAAAA1111A1Z1",
    quantity: 500,
    apparelType: "Pima Cotton T-Shirts & Hoodies",
    message: "Interested in sourcing our autumn apparel inventory from Ludhiana. We need customized tagging and bulk pricing.",
    status: "New",
    date: "2026-07-14T11:20:00Z"
  },
  {
    id: "lead-2",
    name: "Ritu Vardhan",
    email: "ritu@ananyafashions.com",
    phone: "9812345678",
    companyName: "Ananya Boutiques Mumbai",
    quantity: 150,
    apparelType: "Silk Sherwani & Velvet Lehenga Sets",
    message: "Looking for festival collection premium wear. Please send catalog samples.",
    status: "Contacted",
    date: "2026-07-12T09:45:00Z"
  }
];

const initialOrders: Order[] = [
  {
    id: "LWF-10492",
    customerName: "Karan Johar",
    customerEmail: "karan@dharma.com",
    customerPhone: "9988776655",
    shippingAddress: "Flat 402, Sea Green Apartments, Bandra West, Mumbai, MH - 400050",
    items: [
      {
        id: "prod-1",
        name: "Royal Banarasi Silk Sherwani Set",
        price: 18999,
        quantity: 1,
        size: "L",
        color: "Royal Ivory Gold",
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80"
      }
    ],
    subtotal: 18999,
    discount: 1899.9,
    tax: 2051.89,
    total: 19150.99,
    paymentMethod: "ONLINE",
    status: "Dispatched",
    date: "2026-07-15T08:30:00Z"
  }
];

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [leads, setLeads] = useState<WholesaleLead[]>(initialLeads);
  const [isLoaded, setIsLoaded] = useState(false);

  // Hydrate from localStorage once client mounts
  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem("lwf_products");
      const storedOrders = localStorage.getItem("lwf_orders");
      const storedCoupons = localStorage.getItem("lwf_coupons");
      const storedLeads = localStorage.getItem("lwf_leads");

      if (storedProducts) setProducts(JSON.parse(storedProducts));
      if (storedOrders) setOrders(JSON.parse(storedOrders));
      if (storedCoupons) setCoupons(JSON.parse(storedCoupons));
      if (storedLeads) setLeads(JSON.parse(storedLeads));
    } catch (e) {
      console.error("Failed to parse localStorage data", e);
    }
    setIsLoaded(true);
  }, []);

  // Save updates to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("lwf_products", JSON.stringify(products));
    }
  }, [products, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("lwf_orders", JSON.stringify(orders));
    }
  }, [orders, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("lwf_coupons", JSON.stringify(coupons));
    }
  }, [coupons, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("lwf_leads", JSON.stringify(leads));
    }
  }, [leads, isLoaded]);

  // Actions
  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  const addLead = (newLead: Omit<WholesaleLead, "id" | "status" | "date">) => {
    const lead: WholesaleLead = {
      ...newLead,
      id: `lead-${Date.now()}`,
      status: "New",
      date: new Date().toISOString()
    };
    setLeads((prev) => [lead, ...prev]);
  };

  const updateLeadStatus = (id: string, status: WholesaleLead["status"]) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
  };

  const addCoupon = (coupon: Coupon) => {
    setCoupons((prev) => [coupon, ...prev]);
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        coupons,
        leads,
        isLoaded,
        addProduct,
        updateProduct,
        deleteProduct,
        addOrder,
        updateOrderStatus,
        addLead,
        updateLeadStatus,
        addCoupon,
        deleteCoupon
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
