"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useStore } from "@/context/StoreContext";
import { LuxuryButton, LuxuryInput, LuxurySelect, LuxuryModal } from "@/components/ui/LuxuryUI";
import { Factory, ShieldCheck, Truck, Scale, Sparkles, Check, ChevronRight } from "lucide-react";

export default function Wholesale() {
  const { addLead } = useStore();

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [gstin, setGstin] = useState("");
  const [quantity, setQuantity] = useState("50-100");
  const [apparelType, setApparelType] = useState("All Garments");
  const [message, setMessage] = useState("");

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [leadTicket, setLeadTicket] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !companyName) return;

    // Convert string qty to mock number for database schema
    let qtyNum = 50;
    if (quantity === "100-500") qtyNum = 250;
    else if (quantity === "500-1000") qtyNum = 750;
    else if (quantity === "1000+") qtyNum = 1500;

    addLead({
      name,
      email,
      phone,
      companyName,
      gstin: gstin || undefined,
      quantity: qtyNum,
      apparelType,
      message
    });

    const ticketId = `LWF-LEAD-${Math.floor(100000 + Math.random() * 900000)}`;
    setLeadTicket(ticketId);
    setIsSuccessModalOpen(true);

    // Reset Form
    setName("");
    setEmail("");
    setPhone("");
    setCompanyName("");
    setGstin("");
    setQuantity("50-100");
    setApparelType("All Garments");
    setMessage("");
  };

  const benefits = [
    {
      icon: <Scale className="h-6 w-6 text-luxury-gold" />,
      title: "Scale Pricing Structures",
      desc: "Unlock bulk garment discounts starting from 30% up to 55% off retail costs. Lower your inventory overhead immediately."
    },
    {
      icon: <Factory className="h-6 w-6 text-luxury-gold" />,
      title: "Custom Brand Label Weaving",
      desc: "Avail custom embroidery, custom tags, private labeling, and size alterations matching your brand's lookbook specifications."
    },
    {
      icon: <Truck className="h-6 w-6 text-luxury-gold" />,
      title: "Ludhiana Weaving Priority Dispatch",
      desc: "Enjoy direct factory dispatch, flexible freight choices, and real-time tracking from our central warehouse directly to yours."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-luxury-gold" />,
      title: "Input Tax Credit Invoicing",
      desc: "Receive verified invoices containing your GSTIN details to offset taxes. Simple compliance and clear books."
    }
  ];

  return (
    <>
      <Header />

      <main className="flex-grow bg-luxury-beige">
        {/* Banner Section */}
        <section className="relative py-24 bg-luxury-black text-luxury-beige text-center overflow-hidden border-b border-luxury-gold/15">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&auto=format&fit=crop&q=80"
              alt="Factory Loom"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent z-10" />

          <div className="relative max-w-3xl mx-auto space-y-6 px-4 z-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-luxury-gold/30 bg-luxury-gold/5 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-luxury-gold" />
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-luxury-gold-light">
                B2B Clothing Supply Chains
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold tracking-wide text-luxury-beige leading-tight">
              Grow Your Business With Our <br />
              <span className="text-gold-gradient font-light italic font-serif">Bulk Factory Rates</span>
            </h1>
            <p className="text-sm sm:text-base text-luxury-beige/70 leading-relaxed font-sans max-w-xl mx-auto">
              Partner with Ludhiana&apos;s leading garment factory. Stock your boutiques, retail stores, or ecommerce shops directly from the looms.
            </p>
          </div>
        </section>

        {/* Benefits Cards Section */}
        <section className="py-24 px-4 sm:px-8 max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
              Wholesale Features
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold tracking-wide text-luxury-black">
              Certified B2B Partnership Benefits
            </h2>
            <div className="h-0.5 w-16 bg-luxury-gold mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="bg-luxury-cream/15 p-6 border border-luxury-gold/5 space-y-4 hover:border-luxury-gold/25 hover:shadow-lg transition-all duration-300">
                <div className="h-12 w-12 rounded-full bg-luxury-cream border border-luxury-gold/10 flex items-center justify-center">
                  {b.icon}
                </div>
                <h3 className="font-serif text-lg font-medium text-luxury-black">
                  {b.title}
                </h3>
                <p className="text-xs text-luxury-charcoal/75 leading-relaxed font-sans">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Inquiry Form Grid Section */}
        <section className="py-20 px-4 sm:px-8 border-t border-luxury-cream bg-luxury-cream/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Info details column */}
            <div className="lg:col-span-2 space-y-6 lg:sticky lg:top-28">
              <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold block">
                Direct Inquiry
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-luxury-black leading-tight">
                Submit Wholesale <br />
                <span className="text-luxury-gold italic font-light">Lead Partnership Form</span>
              </h2>
              <p className="text-xs sm:text-sm text-luxury-charcoal/70 leading-relaxed font-sans">
                Complete this quick inquiry sheet and a dedicated relationship specialist will get in touch with you within 12 working hours via phone or email to discuss custom pricing packages, catalogs, and sample schedules.
              </p>

              <div className="space-y-4 pt-4 border-t border-luxury-cream">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-luxury-gold-dark font-sans">1</span>
                  </div>
                  <p className="text-xs text-luxury-charcoal/80 font-semibold font-sans">
                    Submit business records & garment requirements
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-luxury-gold-dark font-sans">2</span>
                  </div>
                  <p className="text-xs text-luxury-charcoal/80 font-semibold font-sans">
                    Receive direct-factory catalog and rate sheet
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-luxury-gold-dark font-sans">3</span>
                  </div>
                  <p className="text-xs text-luxury-charcoal/80 font-semibold font-sans">
                    Confirm fabric quality samples and dispatch setup
                  </p>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-3 bg-luxury-beige border border-luxury-gold/15 p-6 sm:p-10 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <LuxuryInput
                    label="Full Name"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <LuxuryInput
                    label="Business Email"
                    placeholder="name@company.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <LuxuryInput
                    label="Business Phone Number"
                    placeholder="+91 99999-99999"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                  <LuxuryInput
                    label="Company / Boutique Name"
                    placeholder="Enter business entity name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <LuxuryInput
                    label="Business GSTIN (Optional)"
                    placeholder="e.g. 07AAAAA1111A1Z1"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                  />
                  <LuxurySelect
                    label="Target Purchase Quantity (Units)"
                    options={[
                      { value: "50-100", label: "50 to 100 pieces" },
                      { value: "100-500", label: "100 to 500 pieces" },
                      { value: "500-1000", label: "500 to 1000 pieces" },
                      { value: "1000+", label: "More than 1000 pieces" }
                    ]}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>

                <LuxurySelect
                  label="Primary Apparel Segment Interest"
                  options={[
                    { value: "All Garments", label: "All Garments Portfolio" },
                    { value: "Ethnic Sherwanis & Lehenga Sets", label: "Ethnic Wear (Banarasi Silks & Velvets)" },
                    { value: "Cashmere Overcoats & Cardigans", label: "Winter Wear (Merino Cashmere)" },
                    { value: "Streetwear Hoodies & T-shirts", label: "Streetwear Knitwear (French Terry)" },
                    { value: "Selvedge Indigo Jeans & Jackets", label: "Denim Garments" },
                    { value: "Linen Shirts & Chambray Shirts", label: "Premium Shirts" },
                    { value: "Kids Ethnic & Overalls", label: "Kids Garments" }
                  ]}
                  value={apparelType}
                  onChange={(e) => setApparelType(e.target.value)}
                />

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 font-medium">
                    Additional details / specifications
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write color codes, custom labeling instructions, material mixes, fit details, etc..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-transparent border-b border-luxury-charcoal/20 p-3 text-xs text-luxury-black focus:border-luxury-gold focus:outline-none placeholder-luxury-charcoal/30 resize-none font-sans"
                  />
                </div>

                <div className="pt-2">
                  <LuxuryButton type="submit" variant="primary" className="w-full h-12 flex items-center justify-center gap-2 group">
                    Submit Inquiry Lead
                    <ChevronRight className="h-4 w-4 text-luxury-gold group-hover:translate-x-1 transition-transform" />
                  </LuxuryButton>
                </div>
              </form>
            </div>
          </div>
        </section>


      {/* Success Modal */}
      <LuxuryModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        title="Inquiry Lead Registered"
      >
        <div className="text-center py-6 space-y-6">
          <div className="h-16 w-16 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Check className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-semibold text-luxury-black tracking-wide">
              Lead Submitted Successfully
            </h3>
            <p className="text-xs text-luxury-charcoal/70 leading-relaxed font-sans max-w-sm mx-auto">
              Your partnership request has been recorded under reference ticket: <br />
              <span className="font-mono font-bold text-luxury-gold-dark text-sm bg-luxury-cream/60 px-3 py-1 mt-1.5 inline-block">
                {leadTicket}
              </span>
            </p>
          </div>
          <p className="text-xs text-luxury-charcoal/80 font-sans leading-relaxed pt-2 border-t border-luxury-cream">
            Our B2B relationship specialist will contact you on the phone line and email address provided within 12 working hours to discuss bulk rates and share catalogs.
          </p>
          <div className="pt-4">
            <LuxuryButton onClick={() => setIsSuccessModalOpen(false)} variant="primary">
              Close Window
            </LuxuryButton>
          </div>
        </div>
      </LuxuryModal>

      </main>

      <Footer />
    </>
  );
}

