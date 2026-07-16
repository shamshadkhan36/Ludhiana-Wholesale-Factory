"use client";

import React, { ForwardedRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";


// ==========================================
// 1. LuxuryButton
// ==========================================
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const LuxuryButton = React.forwardRef(
  (
    { children, variant = "primary", size = "md", isLoading, className = "", ...props }: ButtonProps,
    ref: ForwardedRef<HTMLButtonElement>
  ) => {
    const baseStyle =
      "relative inline-flex items-center justify-center font-sans uppercase tracking-[0.15em] text-xs font-semibold overflow-hidden transition-luxury focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

    const sizeStyles = {
      sm: "px-4 py-2 text-[10px]",
      md: "px-7 py-3.5",
      lg: "px-9 py-5 text-sm"
    };

    const variantStyles = {
      primary: "bg-luxury-black text-luxury-beige border border-luxury-black hover:bg-transparent hover:text-luxury-black",
      secondary: "bg-luxury-cream text-luxury-black border border-transparent hover:bg-luxury-black hover:text-luxury-cream",
      gold: "bg-luxury-gold text-luxury-black border border-luxury-gold hover:bg-luxury-black hover:text-luxury-gold",
      outline: "bg-transparent text-luxury-black border border-luxury-black hover:bg-luxury-black hover:text-luxury-beige",
      ghost: "bg-transparent text-luxury-black hover:bg-luxury-cream/50"
    };

    return (
      <button
        ref={ref}
        className={`${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-3 w-3 text-current" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Processing...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);
LuxuryButton.displayName = "LuxuryButton";

// ==========================================
// 2. LuxuryInput
// ==========================================
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const LuxuryInput = React.forwardRef(
  (
    { label, error, className = "", ...props }: InputProps,
    ref: ForwardedRef<HTMLInputElement>
  ) => {
    return (
      <div className="w-full mb-4">
        {label && (
          <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 mb-1.5 font-medium">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full bg-transparent border-b border-luxury-charcoal/30 px-0 py-2.5 text-sm text-luxury-black focus:border-luxury-gold focus:outline-none transition-luxury placeholder-luxury-charcoal/30 ${
            error ? "border-red-500 focus:border-red-500" : ""
          } ${className}`}
          {...props}
        />
        {error && <p className="text-[10px] text-red-500 mt-1 font-sans">{error}</p>}
      </div>
    );
  }
);
LuxuryInput.displayName = "LuxuryInput";

// ==========================================
// 3. LuxurySelect
// ==========================================
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  error?: string;
}

export const LuxurySelect = React.forwardRef(
  (
    { label, options, error, className = "", ...props }: SelectProps,
    ref: ForwardedRef<HTMLSelectElement>
  ) => {
    return (
      <div className="w-full mb-4">
        {label && (
          <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 mb-1.5 font-medium">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={`w-full bg-transparent border-b border-luxury-charcoal/30 px-0 py-2.5 text-sm text-luxury-black focus:border-luxury-gold focus:outline-none transition-luxury ${
            error ? "border-red-500 focus:border-red-500" : ""
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-luxury-beige text-luxury-black">
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-[10px] text-red-500 mt-1 font-sans">{error}</p>}
      </div>
    );
  }
);
LuxurySelect.displayName = "LuxurySelect";

// ==========================================
// 4. LuxuryBadge
// ==========================================
export const LuxuryBadge: React.FC<{
  children: React.ReactNode;
  variant?: "primary" | "gold" | "outline" | "danger" | "success";
  className?: string;
}> = ({ children, variant = "outline", className = "" }) => {
  const baseStyle =
    "inline-flex items-center px-2 py-0.5 text-[9px] font-semibold uppercase tracking-widest rounded-full font-sans";

  const variantStyles = {
    primary: "bg-luxury-black text-luxury-beige",
    gold: "bg-luxury-gold/25 text-luxury-gold-dark border border-luxury-gold/40",
    outline: "border border-luxury-charcoal/20 text-luxury-charcoal",
    danger: "bg-red-50 text-red-700 border border-red-200",
    success: "bg-green-50 text-green-700 border border-green-200"
  };

  return <span className={`${baseStyle} ${variantStyles[variant]} ${className}`}>{children}</span>;
};

// ==========================================
// 5. LuxuryModal
// ==========================================
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

export const LuxuryModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md"
}) => {
  const sizes = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-5xl"
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
            className={`relative w-full bg-luxury-beige border border-luxury-gold/20 shadow-2xl p-6 md:p-8 z-10 overflow-y-auto max-h-[90vh] ${sizes[size]}`}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-luxury-charcoal hover:text-luxury-gold transition-colors focus:outline-none"
            >
              <X className="h-5 w-5" />
            </button>

            {title && (
              <h3 className="font-serif text-2xl font-medium tracking-wider mb-6 text-luxury-black border-b border-luxury-cream pb-3">
                {title}
              </h3>
            )}

            <div>{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ==========================================
// 6. LuxuryDrawer
// ==========================================
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  side?: "right" | "left";
  title?: string;
  children: React.ReactNode;
}

export const LuxuryDrawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  side = "right",
  title,
  children
}) => {
  const isRight = side === "right";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Drawer Container */}
          <div className={`fixed inset-y-0 ${isRight ? "right-0" : "left-0"} max-w-full flex`}>
            <motion.div
              initial={{ x: isRight ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRight ? "100%" : "-100%" }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
              className="relative w-screen max-w-md bg-luxury-beige border-l border-luxury-gold/15 shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-luxury-cream flex items-center justify-between">
                {title ? (
                  <h3 className="font-serif text-xl font-medium tracking-wider uppercase text-luxury-black">
                    {title}
                  </h3>
                ) : (
                  <div />
                )}
                <button
                  onClick={onClose}
                  className="text-luxury-charcoal hover:text-luxury-gold transition-colors focus:outline-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ==========================================
// 7. LuxuryAccordion
// ==========================================
interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export const LuxuryAccordion: React.FC<{ items: AccordionItem[] }> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full divide-y divide-luxury-cream border-y border-luxury-cream">
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div key={item.id} className="py-4">
            <button
              onClick={() => toggle(item.id)}
              className="w-full flex items-center justify-between text-left text-sm font-medium uppercase tracking-wider text-luxury-black py-2 focus:outline-none"
            >
              <span>{item.title}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-luxury-gold font-light"
              >
                +
              </motion.span>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 pb-2 text-xs leading-relaxed text-luxury-charcoal/80 font-sans">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
