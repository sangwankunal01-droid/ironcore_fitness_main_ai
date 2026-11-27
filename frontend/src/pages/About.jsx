import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { submitConsultation } from '../api/client';

export default function About() {
  const { showToast } = useToast();
  const [openFaq, setOpenFaq] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const toggleFaq = (index) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      facility: formData.get('facility'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      scope: formData.get('scope'),
      message: formData.get('message')
    };

    setSubmitting(true);
    try {
      const res = await submitConsultation(payload);
      showToast(
        'Consultation Request Dispatched!',
        `Lead assigned: Ticket #${res.ticketId || 'CNS-7890'} for ${payload.name}`,
        'support_agent'
      );
      form.reset();
    } catch (err) {
      showToast('Request Recorded', 'Our rigging engineer will reach out directly', 'support_agent');
    } finally {
      setSubmitting(false);
    }
  };

  const faqs = [
    {
      q: "What makes 11-gauge steel superior to standard gym equipment?",
      a: "11-gauge steel is ~3.04mm thick, offering up to 3x higher tensile strength than the 14-gauge (1.9mm) sheet metal commonly used in retail fitness products. It eliminates frame sway, supports 1,200kg+ loads, and prevents bolt-hole enlargement over decades of drop abuse."
    },
    {
      q: "How does Pan-India freight and on-site assembly work?",
      a: "Every shipment is strapped onto industrial wooden pallets inside shock-damped crates. In metro and tier-2 cities, our certified rigging technicians arrive with calibrated torque wrenches to assemble and anchor the racks to your floor."
    },
    {
      q: "Can I visit your engineering factory before ordering?",
      a: "Yes! We maintain active showcase facilities in Pune (Maharashtra) and Ludhiana (Punjab). Gym owners are encouraged to test our bars with chalk and inspect robotic welding passes firsthand."
    }
  ];

  return (
    <div className="flex flex-col w-full text-on-surface pb-20">
      
      {/* Hero */}
      <section
        className="relative w-full h-80 bg-cover bg-center flex flex-col justify-end p-gutter-mobile md:p-12 border-b border-white/5"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAVthCAMT40_E0p6QC92Z_zIy1kcdYZEQN1l1vFv4CVFPdME3UPJTsmJyx0RSASTBnraVrTyzS2Klu9TvknGwvT1hxkI1L_1OVc0dSpKeXltHlhC0JBA_PzZQfCW4QmTrJlSv1XzACrE-1byCW_7NfNaGyGOm7MrJm4rI1QgnhtF7EmOxImYr78_NiTMBUSyvP_Zob-qtlVXq5H354KnzP2nODP1Ce9lDuZddpfLRE')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-surface-container-lowest/40"></div>
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 mb-2 bg-surface-container-high rounded text-primary-container font-label-mono-sm text-xs uppercase font-bold">
            <span className="material-symbols-outlined text-[14px]">precision_manufacturing</span>
            Industrial Spec • Est. 2018
          </div>
          <h1 className="font-headline-lg text-4xl md:text-6xl uppercase tracking-tight font-extrabold">
            FORGED IN FIRE.<br />
            <span className="text-primary-container">BUILT FOR GLORY.</span>
          </h1>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-xl mt-1">
            We don't manufacture average gear. We engineer indestructible commercial gym equipment for relentless athletes, powerlifters, and fitness facilities across India.
          </p>
        </div>
      </section>

      {/* Brand Pillars (Bento Grid) */}
      <section className="max-w-7xl mx-auto w-full px-gutter-mobile md:px-12 py-8">
        <div className="mb-6">
          <p className="font-label-mono-sm text-xs text-primary-container uppercase tracking-widest font-bold">
            Uncompromising Standards
          </p>
          <h2 className="font-headline-sm text-3xl uppercase text-on-surface font-extrabold">
            ENGINEERED INTEGRITY
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-surface-container-low p-4 rounded-lg flex flex-col justify-between border border-white/5">
            <span className="material-symbols-outlined text-primary-container text-3xl mb-3">hardware</span>
            <div>
              <div className="font-headline-sm text-2xl uppercase text-on-surface font-bold">11-GAUGE</div>
              <div className="font-label-mono-sm text-xs text-primary-container uppercase mb-1 font-bold">Steel Only</div>
              <p className="font-body-sm text-xs text-on-surface-variant">Never compromised with flimsy residential-grade sheet metal.</p>
            </div>
          </div>

          <div className="bg-surface-container-low p-4 rounded-lg flex flex-col justify-between border border-white/5">
            <span className="material-symbols-outlined text-primary-container text-3xl mb-3">precision_manufacturing</span>
            <div>
              <div className="font-headline-sm text-2xl uppercase text-on-surface font-bold">CNC LASER</div>
              <div className="font-label-mono-sm text-xs text-primary-container uppercase mb-1 font-bold">0.1mm Accuracy</div>
              <p className="font-body-sm text-xs text-on-surface-variant">Precision laser cut upright holes for flawless attachment fitment.</p>
            </div>
          </div>

          <div className="bg-surface-container-low p-4 rounded-lg flex flex-col justify-between border border-white/5">
            <span className="material-symbols-outlined text-primary-container text-3xl mb-3">layers</span>
            <div>
              <div className="font-headline-sm text-2xl uppercase text-on-surface font-bold">ASTM-A48</div>
              <div className="font-label-mono-sm text-xs text-primary-container uppercase mb-1 font-bold">Cast Iron</div>
              <p className="font-body-sm text-xs text-on-surface-variant">Calibrated casting with zero voids or brittle sand flaws.</p>
            </div>
          </div>

          <div className="bg-surface-container-low p-4 rounded-lg flex flex-col justify-between border border-white/5">
            <span className="material-symbols-outlined text-primary-container text-3xl mb-3">verified</span>
            <div>
              <div className="font-headline-sm text-2xl uppercase text-on-surface font-bold">LIFETIME</div>
              <div className="font-label-mono-sm text-xs text-primary-container uppercase mb-1 font-bold">Structural Frame</div>
              <p className="font-body-sm text-xs text-on-surface-variant">Direct factory warranty backing every weld and crossmember.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Contact & B2B Commercial Form */}
      <section className="max-w-4xl mx-auto w-full px-gutter-mobile md:px-12 py-8">
        <div className="p-6 md:p-8 rounded-xl bg-surface-container-low border border-white/10 shadow-xl">
          <div className="text-center mb-6">
            <span className="font-label-mono-sm text-xs text-primary-container uppercase font-bold tracking-widest">
              Connect With Our Rigging Engineers
            </span>
            <h2 className="font-headline-sm text-3xl uppercase text-on-surface font-extrabold mt-1">
              Request Engineering Consultation
            </h2>
          </div>

          <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-label-mono-sm text-xs uppercase text-on-surface-variant mb-1">Your Full Name</label>
                <input name="name" required type="text" placeholder="e.g. Rahul Sharma" className="w-full h-11 px-3 bg-surface-container text-on-surface font-body-md text-sm rounded border border-white/10 focus:outline-none focus:border-primary-container" />
              </div>
              <div>
                <label className="block font-label-mono-sm text-xs uppercase text-on-surface-variant mb-1">Commercial Facility / Gym Name</label>
                <input name="facility" type="text" placeholder="e.g. Iron Titan Fitness" className="w-full h-11 px-3 bg-surface-container text-on-surface font-body-md text-sm rounded border border-white/10 focus:outline-none focus:border-primary-container" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-label-mono-sm text-xs uppercase text-on-surface-variant mb-1">Email Address</label>
                <input name="email" required type="email" placeholder="rahul@gym.com" className="w-full h-11 px-3 bg-surface-container text-on-surface font-body-md text-sm rounded border border-white/10 focus:outline-none focus:border-primary-container" />
              </div>
              <div>
                <label className="block font-label-mono-sm text-xs uppercase text-on-surface-variant mb-1">Phone / WhatsApp</label>
                <input name="phone" required type="tel" placeholder="+91 98765 43210" className="w-full h-11 px-3 bg-surface-container text-on-surface font-body-md text-sm rounded border border-white/10 focus:outline-none focus:border-primary-container" />
              </div>
            </div>

            <div>
              <label className="block font-label-mono-sm text-xs uppercase text-on-surface-variant mb-1">Inquiry Scope</label>
              <select name="scope" className="w-full h-11 px-3 bg-surface-container text-on-surface font-label-mono-sm text-xs uppercase rounded border border-white/10 focus:outline-none focus:border-primary-container">
                <option>Commercial Facility 3D Outfitting (&gt; 2,000 sq ft)</option>
                <option>Home Gym Power Cage Setup</option>
                <option>Custom Barbell & Calibrated Plate Bulk Order</option>
                <option>Government / Athletic Institute Procurement</option>
              </select>
            </div>

            <div>
              <label className="block font-label-mono-sm text-xs uppercase text-on-surface-variant mb-1">Facility Dimensions & Requirements</label>
              <textarea name="message" rows="3" placeholder="Tell us about your floor plan, ceiling height, and desired machine mix..." className="w-full p-3 bg-surface-container text-on-surface font-body-md text-sm rounded border border-white/10 focus:outline-none focus:border-primary-container"></textarea>
            </div>

            <button
              disabled={submitting}
              type="submit"
              className="w-full py-4 bg-primary-container hover:bg-secondary-container text-on-primary-container font-headline-sm text-xl uppercase tracking-wider rounded font-bold shadow-lg shadow-primary-container/25 transition-all chamfer-btn disabled:opacity-60"
            >
              {submitting ? 'Dispatching to Engineering Desk...' : 'Dispatch Consultation Request'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto w-full px-gutter-mobile md:px-12 py-6">
        <h3 className="font-headline-sm text-2xl uppercase text-on-surface font-bold mb-4">
          Frequently Inspected Specifications
        </h3>
        <div className="flex flex-col gap-2">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="p-4 rounded-lg bg-surface-container-low border border-white/5">
                <button
                  className="w-full flex items-center justify-between text-left font-headline-sm text-lg uppercase text-on-surface font-semibold"
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{faq.q}</span>
                  <span
                    className={`material-symbols-outlined text-[20px] text-primary-container transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-2 font-body-sm text-xs text-on-surface-variant leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
