"use client";

import React, { useState } from "react";
import { useStore, WholesaleLead } from "@/context/StoreContext";
import { LuxuryButton, LuxuryModal, LuxurySelect } from "@/components/ui/LuxuryUI";
import { Mail, Phone, Calendar, Landmark, Eye, HelpCircle } from "lucide-react";


export default function AdminLeadsPage() {
  const { leads, updateLeadStatus } = useStore();
  const [selectedLead, setSelectedLead] = useState<WholesaleLead | null>(null);

  const handleStatusChange = (leadId: string, newStatus: string) => {
    updateLeadStatus(leadId, newStatus as any);
  };

  return (
    <div className="space-y-8">
      {/* Header title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-luxury-gold/15 pb-6">
        <div>
          <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold block">
            B2B Leads Logger
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide">
            Wholesale Leads
          </h1>
        </div>
      </div>

      {/* Leads table lists */}
      <div className="bg-luxury-charcoal border border-luxury-gold/10 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-luxury-gold/10 text-luxury-beige/50 text-[9px] uppercase tracking-widest">
                <th className="p-4">Business / Company</th>
                <th className="p-4">Contact Person</th>
                <th className="p-4">Target Volume</th>
                <th className="p-4">Apparel Segment</th>
                <th className="p-4">Lead Status</th>
                <th className="p-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-gold/5">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-luxury-black/25 transition-colors">
                  {/* Company */}
                  <td className="p-4">
                    <span className="font-semibold text-luxury-beige block">{lead.companyName}</span>
                    {lead.gstin ? (
                      <span className="text-[8px] font-mono text-luxury-gold-light uppercase tracking-wider block">
                        GST: {lead.gstin}
                      </span>
                    ) : (
                      <span className="text-[8px] text-luxury-beige/40 uppercase tracking-widest block">
                        No GSTIN Provided
                      </span>
                    )}
                  </td>
                  {/* Name details */}
                  <td className="p-4">
                    <span className="font-semibold text-luxury-beige block">{lead.name}</span>
                    <span className="text-[9px] text-luxury-beige/40 block -mt-0.5">{lead.email}</span>
                  </td>
                  {/* Qty */}
                  <td className="p-4 font-bold text-luxury-beige">
                    {lead.quantity} pieces
                  </td>
                  {/* Apparel */}
                  <td className="p-4 truncate max-w-44 text-luxury-beige/80">
                    {lead.apparelType}
                  </td>
                  {/* Status Dropdown selector */}
                  <td className="p-4">
                    <LuxurySelect
                      options={[
                        { value: "New", label: "New Lead" },
                        { value: "Contacted", label: "Contacted" },
                        { value: "Qualified", label: "Qualified" },
                        { value: "Closed", label: "Closed" }
                      ]}
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                      className="mb-0 text-[11px] w-36 bg-luxury-black border-luxury-gold/20 py-1"
                    />
                  </td>
                  {/* Details button */}
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="text-luxury-beige/60 hover:text-luxury-gold transition-colors focus:outline-none"
                      title="View details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details modal popup */}
      <LuxuryModal
        isOpen={!!selectedLead}
        onClose={() => setSelectedLead(null)}
        title={`B2B Lead Details: ${selectedLead?.companyName}`}
      >
        {selectedLead && (
          <div className="space-y-6 text-luxury-black font-sans text-xs">
            {/* Contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-luxury-cream pb-4">
              <div className="space-y-2">
                <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50">
                  Lead Information
                </span>
                <p className="text-sm font-semibold mt-0.5">{selectedLead.name}</p>
                <p className="flex items-center gap-1.5 text-luxury-charcoal/70">
                  <Mail className="h-3.5 w-3.5 text-luxury-gold shrink-0" /> {selectedLead.email}
                </p>
                <p className="flex items-center gap-1.5 text-luxury-charcoal/70">
                  <Phone className="h-3.5 w-3.5 text-luxury-gold shrink-0" /> {selectedLead.phone}
                </p>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50">
                  Business parameters
                </span>
                <p className="text-sm font-semibold mt-0.5 flex items-center gap-1.5">
                  <Landmark className="h-4 w-4 text-luxury-gold-dark shrink-0" /> {selectedLead.companyName}
                </p>
                {selectedLead.gstin && (
                  <p className="text-luxury-gold-dark font-bold font-mono">
                    GSTIN: {selectedLead.gstin}
                  </p>
                )}
                <p className="flex items-center gap-1.5 text-luxury-charcoal/70">
                  <Calendar className="h-3.5 w-3.5 text-luxury-gold shrink-0" /> Date:{" "}
                  {new Date(selectedLead.date).toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            {/* Target values */}
            <div className="grid grid-cols-2 gap-4 border-b border-luxury-cream pb-4">
              <div>
                <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50">
                  Target ordering quantity
                </span>
                <p className="text-sm font-bold text-luxury-black mt-0.5">
                  {selectedLead.quantity} items / pieces
                </p>
              </div>
              <div>
                <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50">
                  Apparel line interest
                </span>
                <p className="text-sm font-bold text-luxury-black mt-0.5">
                  {selectedLead.apparelType}
                </p>
              </div>
            </div>

            {/* Message notes */}
            <div className="space-y-1.5">
              <span className="font-bold text-[9px] uppercase tracking-widest text-luxury-charcoal/50 flex items-center gap-1">
                <HelpCircle className="h-3.5 w-3.5" /> Customer Notes & Details
              </span>
              <p className="leading-relaxed bg-luxury-cream/10 p-3.5 border border-luxury-cream">
                {selectedLead.message || "No additional comments were submitted."}
              </p>
            </div>

            {/* Status change selector */}
            <div className="border-t border-luxury-cream pt-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="font-bold uppercase tracking-wider text-[10px]">Update Lead Status</span>
                <LuxurySelect
                  options={[
                    { value: "New", label: "New Lead" },
                    { value: "Contacted", label: "Contacted" },
                    { value: "Qualified", label: "Qualified" },
                    { value: "Closed", label: "Closed" }
                  ]}
                  value={selectedLead.status}
                  onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                  className="mb-0 text-[11px] w-36 py-1"
                />
              </div>
              <LuxuryButton onClick={() => setSelectedLead(null)} variant="primary">
                Close details
              </LuxuryButton>
            </div>
          </div>
        )}
      </LuxuryModal>
    </div>
  );
}
