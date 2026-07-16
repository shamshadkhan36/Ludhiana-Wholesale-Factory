"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  shippingAddress: string;
  gstin?: string;
  companyName?: string;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  isLoaded: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  registerUser: (name: string, email: string, phone: string, companyName?: string, gstin?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updatedFields: Partial<Omit<User, "id" | "email">>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Load user session on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("lwf_user");
      const storedAdmin = localStorage.getItem("lwf_is_admin");

      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedAdmin) setIsAdmin(JSON.parse(storedAdmin));
    } catch (e) {
      console.error("Failed to load auth session", e);
    }
    setIsLoaded(true);
  }, []);

  // Write changes to localStorage
  useEffect(() => {
    if (isLoaded) {
      if (user) {
        localStorage.setItem("lwf_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("lwf_user");
      }
    }
  }, [user, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("lwf_is_admin", JSON.stringify(isAdmin));
    }
  }, [isAdmin, isLoaded]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simple mock logic
    // Admin login: admin@ludhianawholesale.com / admin123
    // Standard login: any email / any password
    return new Promise((resolve) => {
      setTimeout(() => {
        const cleanEmail = email.trim().toLowerCase();
        if (cleanEmail === "admin@ludhianawholesale.com" && password === "admin123") {
          const adminUser: User = {
            id: "user-admin",
            name: "LWF Admin Administrator",
            email: "admin@ludhianawholesale.com",
            phone: "+91 99999 88888",
            shippingAddress: "Ludhiana Wholesale Factory HQ, Industrial Area-A, Ludhiana, PB - 141003",
            companyName: "Ludhiana Wholesale Factory Pvt Ltd"
          };
          setUser(adminUser);
          setIsAdmin(true);
          resolve(true);
        } else {
          // Check if this is a previously registered user or generate a mockup user
          const mockUser: User = {
            id: `user-${Date.now()}`,
            name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
            email,
            phone: "+91 98765 43210",
            shippingAddress: "House 204, Model Town, Ludhiana, Punjab - 141002"
          };
          setUser(mockUser);
          setIsAdmin(false);
          resolve(true);
        }
      }, 500);
    });
  };

  const registerUser = async (
    name: string,
    email: string,
    phone: string,
    companyName?: string,
    gstin?: string
  ): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          id: `user-${Date.now()}`,
          name,
          email,
          phone,
          shippingAddress: "",
          companyName,
          gstin
        };
        setUser(newUser);
        setIsAdmin(false);
        resolve(true);
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
  };

  const updateProfile = (updatedFields: Partial<Omit<User, "id" | "email">>) => {
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        ...updatedFields
      };
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, isLoaded, login, registerUser, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
