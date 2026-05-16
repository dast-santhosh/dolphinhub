import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, MessageCircle, MapPin, Send, Loader2 } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Enquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const phoneNo = "6369557595";
  const whatsappNo = "7397557595";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      alert("Please fill in your Name, Phone Number, and Message.");
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      const text = `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email || 'N/A'}\nSubject: ${formData.subject}\nMessage: ${formData.message}`;
      const url = `https://wa.me/91${whatsappNo}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
      setFormData({ name: '', phone: '', email: '', subject: 'General Enquiry', message: '' });
    }, 1000);
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* SECTION 1 — HERO */}
      <section className="bg-gradient-to-br from-[#0a1628] to-[#185FA5] py-[80px] px-5 text-center mt-[70px] md:mt-[80px]">
        <div className="max-w-[860px] mx-auto">
          <div className="text-white/50 text-sm font-medium mb-4 tracking-wide">
            <Link to="/" className="hover:text-white transition-colors">Home</Link> &gt; Contact Us
          </div>
          <h1 className="text-[36px] font-bold text-white leading-tight mb-4 drop-shadow-md">
            Get in Touch
          </h1>
          <p className="text-[16px] text-white/70 max-w-lg mx-auto leading-relaxed">
            We're just a message or a call away.
          </p>
          {/* Store exterior image */}
          <div className="mt-8 max-w-xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
            <img
              src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAG9K2qW5knvnZ2To78hmcrGn-2G4vyoc4oM6Pp-NHANt0ijZqkhKeJaG0ng_LkXZvUHhMH8HI4yF2Vcq3sZwqCvnm2eZNZMpmIKiRhuF7VOL4hkZL8aSdHOm3AO1vNp0-HCVzNZXjehiMtA=s680-w680-h510-rw"
              alt="Dolphin Hub Store Exterior"
              className="w-full h-48 object-cover"
            />
          </div>
        </div>
      </section>

      <div className="max-w-[860px] mx-auto px-5 pb-20">
        {/* SECTION 2 — CONTACT CARDS ROW */}
        <section className="-mt-12 mb-20 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Call Us */}
            <a 
              href={`tel:+91${phoneNo}`}
              className="bg-white rounded-xl shadow-md border border-slate-100 p-6 text-center hover:-translate-y-1 hover:border-[#185FA5] hover:shadow-lg transition-all group block"
            >
              <div className="w-14 h-14 bg-[#E6F1FB] text-[#185FA5] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <PhoneCall size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Call Us</h3>
              <p className="text-slate-600 font-medium mb-3">+91 {phoneNo}</p>
              <span className="text-sm font-bold text-green-600">Tap to call</span>
            </a>

            {/* WhatsApp */}
            <a 
              href={`https://wa.me/91${whatsappNo}?text=Hello+Dolphin+Hub,+I+have+an+enquiry.`}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-xl shadow-md border border-slate-100 p-6 text-center hover:-translate-y-1 hover:border-[#25D366] hover:shadow-lg transition-all group block"
            >
              <div className="w-14 h-14 bg-green-50 text-[#25D366] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">WhatsApp Us</h3>
              <p className="text-slate-600 font-medium mb-3">+91 {whatsappNo}</p>
              <span className="text-sm font-medium text-slate-500">Usually replies in minutes</span>
            </a>

            {/* Location */}
            <a 
              href="https://share.google/uXRDfVKgu8cl0U4VI"
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-xl shadow-md border border-slate-100 p-6 text-center hover:-translate-y-1 hover:border-red-500 hover:shadow-lg transition-all group block"
            >
              <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MapPin size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Visit Us</h3>
              <p className="text-slate-600 font-medium mb-3">Karaikudi, Tamil Nadu</p>
              <span className="text-sm font-medium text-slate-500">Open: 8 AM – 8 PM Daily</span>
            </a>
          </div>
        </section>

        {/* SECTION 3 — CONTACT FORM + MAP */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Form */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8">
              <h2 className="text-[20px] font-bold text-slate-900 mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name *</label>
                  <input 
                    type="text" name="name" required value={formData.name} onChange={handleChange}
                    className="w-full border-[1.5px] border-[#E2E8F0] rounded-lg p-[12px] text-slate-900 focus:border-[#185FA5] focus:ring-0 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number *</label>
                  <input 
                    type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                    className="w-full border-[1.5px] border-[#E2E8F0] rounded-lg p-[12px] text-slate-900 focus:border-[#185FA5] focus:ring-0 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email (Optional)</label>
                  <input 
                    type="email" name="email" value={formData.email} onChange={handleChange}
                    className="w-full border-[1.5px] border-[#E2E8F0] rounded-lg p-[12px] text-slate-900 focus:border-[#185FA5] focus:ring-0 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Subject</label>
                  <select 
                    name="subject" value={formData.subject} onChange={handleChange}
                    className="w-full border-[1.5px] border-[#E2E8F0] rounded-lg p-[12px] text-slate-900 focus:border-[#185FA5] focus:ring-0 outline-none transition-colors bg-white"
                  >
                    <option>General Enquiry</option>
                    <option>Bike Rental</option>
                    <option>Printing Services</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Message *</label>
                  <textarea 
                    name="message" rows="4" required value={formData.message} onChange={handleChange}
                    className="w-full border-[1.5px] border-[#E2E8F0] rounded-lg p-[12px] text-slate-900 focus:border-[#185FA5] focus:ring-0 outline-none transition-colors resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-[#185FA5] text-white font-bold py-3.5 rounded-full hover:bg-[#0C447C] transition-colors active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <><Loader2 size={18} className="animate-spin" /> Opening WhatsApp...</>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </button>
              </form>
            </div>

            {/* Map — Real Embed + Store Photo */}
            <div className="flex flex-col gap-4 h-full">
              {/* Google Maps Embed — Actual Dolphin Hub Location */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200 flex-grow">
                <iframe
                  title="Dolphin Hub Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.3!2d78.7917646!3d10.10101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0067868cd133f7%3A0x57c0805dd5a252a6!2sDolphin%20Hub!5e0!3m2!1sen!2sin!4v1715600000000!5m2!1sen!2sin"
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              {/* Store Exterior Photo */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200 relative">
                <img
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAG9K2qW5knvnZ2To78hmcrGn-2G4vyoc4oM6Pp-NHANt0ijZqkhKeJaG0ng_LkXZvUHhMH8HI4yF2Vcq3sZwqCvnm2eZNZMpmIKiRhuF7VOL4hkZL8aSdHOm3AO1vNp0-HCVzNZXjehiMtA=s680-w680-h510-rw"
                  alt="Dolphin Hub Store"
                  className="w-full h-[130px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-3">
                  <span className="text-white text-sm font-bold">📍 Karaikudi, Tamil Nadu</span>
                </div>
              </div>
              <a
                href="https://share.google/uXRDfVKgu8cl0U4VI"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#185FA5] text-white font-bold py-3 rounded-xl hover:bg-[#0C447C] transition-colors text-sm"
              >
                <MapPin size={16} /> Open in Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 4 — OPERATING HOURS */}
        <section className="mb-20 max-w-2xl mx-auto">
          <h2 className="text-[24px] font-bold text-slate-900 text-center mb-8">Operating Hours</h2>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="divide-y divide-slate-100">
              <div className="flex justify-between items-center p-5 hover:bg-slate-50 transition-colors">
                <span className="font-bold text-slate-800">Monday – Saturday</span>
                <span className="text-slate-600 font-medium bg-slate-100 px-3 py-1 rounded-md text-sm">8:00 AM – 8:00 PM</span>
              </div>
              <div className="flex justify-between items-center p-5 hover:bg-slate-50 transition-colors">
                <span className="font-bold text-slate-800">Sunday</span>
                <span className="text-slate-600 font-medium bg-slate-100 px-3 py-1 rounded-md text-sm">9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between items-center p-5 hover:bg-slate-50 transition-colors">
                <span className="font-bold text-slate-800">Public Holidays</span>
                <span className="text-slate-600 font-medium bg-orange-50 text-orange-700 px-3 py-1 rounded-md text-sm">10:00 AM – 4:00 PM *</span>
              </div>
            </div>
            <div className="bg-slate-50 p-4 text-center text-xs text-slate-500 border-t border-slate-100">
              * Note: Operating hours on holidays may vary. Please call ahead to confirm availability.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;
