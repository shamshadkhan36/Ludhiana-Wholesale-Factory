"use client";

import React, { useState } from "react";
import { useStore, Order } from "@/context/StoreContext";
import { LuxuryButton, LuxuryModal, LuxurySelect } from "@/components/ui/LuxuryUI";
import { Printer, Eye, ShoppingCart, Landmark } from "lucide-react";

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useStore();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleStatusChange = (orderId: string, newStatus: string) => {
    updateOrderStatus(orderId, newStatus as any);
  };

  const handlePrintInvoice = (order: Order) => {
    // Simulated print block
    const printContent = `
========================================
        LUDHIANA WHOLESALE FACTORY
      Weaving quality since 1992
========================================
TAX INVOICE - ${order.id}
Date: ${new Date(order.date).toLocaleString()}
Customer: ${order.customerName}
Phone: ${order.customerPhone}
Email: ${order.customerEmail}
${order.companyName ? `Company: ${order.companyName}` : ""}
${order.gstin ? `GSTIN: ${order.gstin}` : ""}
----------------------------------------
Items:
${order.items.map((item) => `- ${item.name} (${item.size}, ${item.color}) x ${item.quantity} = Rs.${(item.price * item.quantity).toLocaleString()}`).join("\n")}
----------------------------------------
Subtotal: Rs.${order.subtotal.toLocaleString()}
Discount: -Rs.${order.discount.toLocaleString()}
12% GST Estimate: Rs.${order.tax.toLocaleString()}
Grand Total Invoiced: Rs.${order.total.toLocaleString()}
----------------------------------------
Payment Method: ${order.paymentMethod}
Status: ${order.status}
Shipping Destination:
${order.shippingAddress}
========================================
Thank you for stocking our apparel.
`;
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(`<pre style="font-family: monospace; padding: 20px; font-size: 13px;">${printContent}</pre>`);
      win.document.close();
      win.print();
    }
  };

  return (
    <div className="space-y-8">
      {/* Header title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-luxury-gold/15 pb-6">
        <div>
          <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold block">
            Shipment Records
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide">
            Manage Orders
          </h1>
        </div>
      </div>

      {/* Orders table list */}
      <div className="bg-luxury-charcoal border border-luxury-gold/10 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-luxury-gold/10 text-luxury-beige/50 text-[9px] uppercase tracking-widest">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Purchase Date</th>
                <th className="p-4">Billing Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Shipping Status</th>
                <th className="p-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-gold/5">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-luxury-black/25 transition-colors">
                  {/* Order ID */}
                  <td className="p-4 font-mono font-bold text-luxury-gold-light">
                    {ord.id}
                  </td>
                  {/* Customer details */}
                  <td className="p-4">
                    <span className="font-semibold text-luxury-beige block">{ord.customerName}</span>
                    <span className="text-[9px] text-luxury-beige/40 block -mt-0.5">{ord.customerEmail}</span>
                  </td>
                  {/* Date */}
                  <td className="p-4 text-luxury-beige/80">
                    {new Date(ord.date).toLocaleDateString("en-IN")}
                  </td>
                  {/* Total */}
                  <td className="p-4 font-bold text-luxury-beige">
                    ₹{ord.total.toLocaleString("en-IN")}
                  </td>
                  {/* Payment */}
                  <td className="p-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider">
                      {ord.paymentMethod}
                    </span>
                  </td>
                  {/* Status Dropdown selector */}
                  <td className="p-4">
                    <LuxurySelect
                      options={[
                        { value: "Pending", label: "Pending" },
                        { value: "Confirmed", label: "Confirmed" },
                        { value: "Processing", label: "Manufacturing" },
                        { value: "Dispatched", label: "Dispatched" },
                        { value: "Delivered", label: "Delivered" },
                        { value: "Cancelled", label: "Cancelled" }
                      ]}
                      value={ord.status}
                      onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                      className="mb-0 text-[11px] w-36 bg-luxury-black border-luxury-gold/20 py-1"
                    />
                  </td>
                  {/* Actions */}
                  <td className="p-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="text-luxury-beige/60 hover:text-luxury-gold transition-colors focus:outline-none"
                        title="View details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handlePrintInvoice(ord)}
                        className="text-luxury-beige/40 hover:text-luxury-gold-light transition-colors focus:outline-none"
                        title="Print invoice"
                      >
                        <Printer className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Order Modal details */}
      <LuxuryModal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Order Details: ${selectedOrder?.id}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6 text-luxury-black font-sans text-xs">
            {/* Header info */}
            <div className="grid grid-cols-2 gap-4 border-b border-luxury-cream pb-4">
              <div>
                <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50">
                  Customer
                </span>
                <p className="text-sm font-semibold mt-0.5">{selectedOrder.customerName}</p>
                <p className="text-luxury-charcoal/60">{selectedOrder.customerEmail}</p>
                <p className="text-luxury-charcoal/60">Phone: {selectedOrder.customerPhone}</p>
              </div>
              <div className="text-right">
                <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50">
                  Fulfillment Status
                </span>
                <p className="text-sm font-bold text-luxury-gold-dark uppercase mt-0.5">
                  {selectedOrder.status}
                </p>
                <p className="text-luxury-charcoal/60">
                  Date: {new Date(selectedOrder.date).toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            {/* B2B segments */}
            {selectedOrder.gstin && (
              <div className="bg-luxury-gold/5 border border-luxury-gold/20 p-3 flex items-center gap-2">
                <Landmark className="h-4 w-4 text-luxury-gold-dark shrink-0" />
                <p>
                  <strong>GST Tax Invoice:</strong> Company name: <strong>{selectedOrder.companyName}</strong> &middot; GSTIN: <strong>{selectedOrder.gstin}</strong>
                </p>
              </div>
            )}

            {/* Items list table */}
            <div className="space-y-2">
              <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50 flex items-center gap-1">
                <ShoppingCart className="h-3.5 w-3.5" /> Itemized List
              </span>
              <div className="divide-y divide-luxury-cream border border-luxury-cream/60 p-3 bg-luxury-cream/10">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between items-center first:pt-0 last:pb-0">
                    <div>
                      <span className="font-serif font-semibold">{item.name}</span>
                      <span className="text-[9px] text-luxury-charcoal/60 uppercase block">
                        Size: {item.size} &middot; Color: {item.color}
                      </span>
                    </div>
                    <span className="font-bold">
                      ₹{item.price.toLocaleString("en-IN")} &times; {item.quantity} = ₹
                      {(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1">
              <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50">
                Shipping Destination
              </span>
              <p className="leading-relaxed bg-luxury-cream/5 p-2.5 border border-luxury-cream/50">
                {selectedOrder.shippingAddress}
              </p>
            </div>

            {/* Financial summaries */}
            <div className="bg-luxury-cream/25 p-4 border-t border-luxury-cream space-y-2.5 font-sans text-xs">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{selectedOrder.subtotal.toLocaleString("en-IN")}</span>
              </div>
              {selectedOrder.discount > 0 && (
                <div className="flex justify-between text-luxury-gold-dark font-medium">
                  <span>Coupon Discount</span>
                  <span>-₹{selectedOrder.discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>12% GST Estimate</span>
                <span>₹{selectedOrder.tax.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between border-t border-luxury-cream/80 pt-2 font-bold text-sm">
                <span>Total Invoice Settlement</span>
                <span>₹{selectedOrder.total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="pt-4 flex justify-end gap-3 border-t border-luxury-cream">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2.5 border border-luxury-charcoal/20 text-xs font-semibold uppercase tracking-wider font-sans focus:outline-none"
              >
                Close Window
              </button>
              <LuxuryButton
                onClick={() => handlePrintInvoice(selectedOrder)}
                variant="primary"
                className="flex items-center gap-1.5"
              >
                <Printer className="h-4 w-4 text-luxury-gold" /> Print GST Invoice
              </LuxuryButton>
            </div>
          </div>
        )}
      </LuxuryModal>
    </div>
  );
}
