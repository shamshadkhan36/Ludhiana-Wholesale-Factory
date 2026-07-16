"use client";

import React, { useState } from "react";
import { useStore, Coupon } from "@/context/StoreContext";
import { LuxuryButton, LuxuryInput, LuxurySelect, LuxuryModal } from "@/components/ui/LuxuryUI";
import { Plus, Trash2, Tag, Percent } from "lucide-react";

export default function AdminCouponsPage() {
  const { coupons, addCoupon, deleteCoupon } = useStore();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"PERCENT" | "FIXED">("PERCENT");
  const [value, setValue] = useState("");
  const [minOrderVal, setMinOrderVal] = useState("");

  const handleOpenAdd = () => {
    setCode("");
    setDiscountType("PERCENT");
    setValue("");
    setMinOrderVal("");
    setIsAddModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !value) return;

    const newCoupon: Coupon = {
      code: code.trim().toUpperCase(),
      discountType,
      value: Number(value),
      minOrderVal: minOrderVal ? Number(minOrderVal) : undefined
    };

    addCoupon(newCoupon);
    setIsAddModalOpen(false);
  };

  const handleDelete = (codeVal: string) => {
    if (confirm(`Are you sure you want to delete coupon ${codeVal}?`)) {
      deleteCoupon(codeVal);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-luxury-gold/15 pb-6">
        <div>
          <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold block">
            Promotion Codes
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide">
            Manage Coupons
          </h1>
        </div>
        <LuxuryButton onClick={handleOpenAdd} variant="gold" className="flex items-center gap-1.5 font-sans text-xs">
          <Plus className="h-4.5 w-4.5" /> Create Promo Code
        </LuxuryButton>
      </div>

      {/* Coupons table lists */}
      <div className="bg-luxury-charcoal border border-luxury-gold/10 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-luxury-gold/10 text-luxury-beige/50 text-[9px] uppercase tracking-widest">
                <th className="p-4">Coupon Promo Code</th>
                <th className="p-4">Discount Type</th>
                <th className="p-4">Discount Value</th>
                <th className="p-4">Minimum Order Requirement</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-gold/5">
              {coupons.map((c) => (
                <tr key={c.code} className="hover:bg-luxury-black/25 transition-colors">
                  {/* Code */}
                  <td className="p-4 font-mono font-bold text-luxury-gold-light tracking-widest">
                    {c.code}
                  </td>
                  {/* Type */}
                  <td className="p-4 uppercase tracking-wider text-[10px] text-luxury-beige/70">
                    {c.discountType === "PERCENT" ? "Percentage Deduct" : "Fixed Cash Discount"}
                  </td>
                  {/* Value */}
                  <td className="p-4 font-bold text-luxury-beige">
                    {c.discountType === "PERCENT" ? `${c.value}% OFF` : `₹${c.value.toLocaleString("en-IN")} OFF`}
                  </td>
                  {/* Min value */}
                  <td className="p-4 text-luxury-beige/80">
                    {c.minOrderVal ? `₹${c.minOrderVal.toLocaleString("en-IN")}` : "No Minimum Limit"}
                  </td>
                  {/* Delete button */}
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(c.code)}
                      className="text-luxury-beige/40 hover:text-red-500 transition-colors focus:outline-none"
                      title="Delete code"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add coupon Modal Popup */}
      <LuxuryModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create Coupon Code">
        <form onSubmit={handleSubmit} className="space-y-6 text-luxury-black font-sans text-xs">
          <LuxuryInput
            label="Promo Code Name"
            placeholder="e.g. FESTIVE25"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <LuxurySelect
              label="Discount Method"
              options={[
                { value: "PERCENT", label: "Percentage Deduct (%)" },
                { value: "FIXED", label: "Fixed Cash Discount (INR)" }
              ]}
              value={discountType}
              onChange={(e) => setDiscountType(e.target.value as any)}
            />
            <LuxuryInput
              label="Discount Value"
              placeholder={discountType === "PERCENT" ? "15" : "500"}
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              required
            />
          </div>

          <LuxuryInput
            label="Minimum Order Value Limit (Optional)"
            placeholder="e.g. 2000"
            type="number"
            value={minOrderVal}
            onChange={(e) => setMinOrderVal(e.target.value)}
          />

          <div className="pt-4 flex gap-3 justify-end border-t border-luxury-cream">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-6 py-3 border border-luxury-charcoal/20 text-xs font-semibold uppercase tracking-wider font-sans focus:outline-none"
            >
              Cancel
            </button>
            <LuxuryButton type="submit" variant="primary">
              Create Coupon
            </LuxuryButton>
          </div>
        </form>
      </LuxuryModal>
    </div>
  );
}
