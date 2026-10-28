"use client";

import React, { useState } from "react";
import { MailIcon, PhoneIcon, MapPinIcon, CheckCircleIcon } from "./Icons";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organizationType: "Restaurant / Food Business",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F0FDF4]/50 border-t border-emerald-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#A7F3D0] text-xs font-bold text-[#065F46] uppercase tracking-wider mb-3 shadow-sm">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Connect with the NourishBridge Team
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Have questions about integrating your restaurant surplus, volunteering as a driver, 
            or registering your community shelter? We would love to collaborate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Left: Contact Info Placeholders */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="p-8 rounded-3xl bg-white border border-zinc-200/90 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-zinc-900">Coordination Desks</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Our support team and volunteer dispatchers are active daily to ensure rapid response for emergency food redistribution.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]/60 text-[#059669] flex items-center justify-center shrink-0">
                    <MailIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-900">Email Inquiries</p>
                    <p className="text-sm text-zinc-600">contact@nourishbridge.org</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]/60 text-[#059669] flex items-center justify-center shrink-0">
                    <PhoneIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-900">Dispatch Helpline</p>
                    <p className="text-sm text-zinc-600">+1 (800) 555-NOURISH</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]/60 text-[#059669] flex items-center justify-center shrink-0">
                    <MapPinIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-900">Headquarters / Project Lab</p>
                    <p className="text-sm text-zinc-600">Campus DBMS Innovation Lab, University Center</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick DBMS Info Badge */}
            <div className="p-5 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46]">
              <span className="font-bold">DBMS Academic Project:</span> Real-time relational transaction tracking, entity relational design, and zero food waste distribution protocol.
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-zinc-200/90 shadow-sm">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center mx-auto mb-4">
                    <CheckCircleIcon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900">Message Received!</h3>
                  <p className="mt-2 text-sm text-zinc-600 max-w-sm mx-auto">
                    Thank you for reaching out. Our redistribution dispatch team will review your message and reply promptly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        organizationType: "Restaurant / Food Business",
                        message: "",
                      });
                    }}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-[#059669] text-white text-xs font-bold shadow hover:bg-[#047857] transition-all"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-zinc-900">Send an Inquiry or Feedback</h3>
                  
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe or Organization Rep"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25 text-sm text-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@organization.org"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25 text-sm text-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      I Am Connecting As
                    </label>
                    <select
                      value={formData.organizationType}
                      onChange={(e) => setFormData({ ...formData, organizationType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25 text-sm text-zinc-800 bg-white"
                    >
                      <option value="Restaurant / Food Business">Restaurant / Food Business</option>
                      <option value="Event Caterer / Wedding Organizer">Event Caterer / Wedding Organizer</option>
                      <option value="NGO / Shelter / Community Kitchen">NGO / Shelter / Community Kitchen</option>
                      <option value="Volunteer Driver / Logistics">Volunteer Driver / Logistics</option>
                      <option value="Student / Faculty / Evaluator">Student / Faculty / Evaluator</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Your Message or Collaboration Inquiry
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your donation frequency, recipient needs, or feedback..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25 text-sm text-zinc-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#059669] text-white font-bold text-sm shadow-md shadow-[#059669]/25 hover:bg-[#047857] hover:shadow-lg transition-all"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
