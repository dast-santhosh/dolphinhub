import { Link } from 'react-router-dom';
import { Bike, Users, Star, Calendar, Handshake, Zap, Heart } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-white min-h-screen font-sans">
      {/* SECTION 1 — HERO */}
      <section className="bg-gradient-to-br from-[#0a1628] to-[#185FA5] py-[60px] px-5 text-center mt-[70px] md:mt-[80px] relative overflow-hidden">
        {/* Illustrated background watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <img src="/illustrated.png" alt="" className="w-[600px] object-contain" />
        </div>
        <div className="max-w-[860px] mx-auto relative z-10">
          <div className="text-white/50 text-sm font-medium mb-4 tracking-wide">
            <Link to="/" className="hover:text-white transition-colors">Home</Link> &gt; About Us
          </div>
          <h1 className="text-[36px] font-bold text-white leading-tight mb-4 drop-shadow-md">
            About Dolphin Hub
          </h1>
          <p className="text-[16px] text-white/70 max-w-lg mx-auto leading-relaxed mb-8">
            Your trusted partner for bike rentals and printing services since 2025.
          </p>
          {/* Store exterior photo */}
          <div className="max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
            <img
              src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAG9K2qW5knvnZ2To78hmcrGn-2G4vyoc4oM6Pp-NHANt0ijZqkhKeJaG0ng_LkXZvUHhMH8HI4yF2Vcq3sZwqCvnm2eZNZMpmIKiRhuF7VOL4hkZL8aSdHOm3AO1vNp0-HCVzNZXjehiMtA=s680-w680-h510-rw"
              alt="Dolphin Hub Store"
              className="w-full h-52 object-cover"
            />
          </div>
        </div>
      </section>

      <div className="max-w-[860px] mx-auto px-5 pb-20">
        {/* SECTION 2 — STATS GRID */}
        <section className="-mt-12 mb-16 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 text-center hover:shadow-md transition-shadow">
              <Bike className="mx-auto text-[#185FA5] mb-2" size={28} />
              <div className="text-[28px] font-bold text-[#185FA5] leading-none mb-1">5+</div>
              <div className="text-[12px] text-[#888] font-bold uppercase tracking-wider">Bikes</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 text-center hover:shadow-md transition-shadow">
              <Users className="mx-auto text-[#185FA5] mb-2" size={28} />
              <div className="text-[28px] font-bold text-[#185FA5] leading-none mb-1">500+</div>
              <div className="text-[12px] text-[#888] font-bold uppercase tracking-wider">Happy Riders</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 text-center hover:shadow-md transition-shadow">
              <Star className="mx-auto text-[#185FA5] mb-2" size={28} />
              <div className="text-[28px] font-bold text-[#185FA5] leading-none mb-1">4.8</div>
              <div className="text-[12px] text-[#888] font-bold uppercase tracking-wider">Rating</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 text-center hover:shadow-md transition-shadow">
              <Calendar className="mx-auto text-[#185FA5] mb-2" size={28} />
              <div className="text-[28px] font-bold text-[#185FA5] leading-none mb-1">2025</div>
              <div className="text-[12px] text-[#888] font-bold uppercase tracking-wider">Established</div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — OUR VALUES */}
        <section className="mb-20">
          <h2 className="text-[24px] font-bold text-slate-900 text-center mb-8">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 border-t-[3px] border-t-[#185FA5] hover:-translate-y-1 transition-transform">
              <Handshake className="text-[#185FA5] mb-4" size={32} />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Honesty</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Transparent pricing. No hidden charges. What you see is exactly what you pay.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 border-t-[3px] border-t-[#185FA5] hover:-translate-y-1 transition-transform">
              <Zap className="text-[#185FA5] mb-4" size={32} />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Speed</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Book in under 2 minutes. Ride in under 10. We respect your time.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 border-t-[3px] border-t-[#185FA5] hover:-translate-y-1 transition-transform">
              <Heart className="text-[#185FA5] mb-4" size={32} />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Community</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Serving our city with pride since day one. We care about our riders and our streets.
              </p>
            </div>
          </div>
        </section>

        {/* MID IMAGE STRIP — hero-bike.png */}
        <section className="mb-20">
          <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-100">
            <img
              src="/hero-bike.png"
              alt="Our Bike Fleet"
              className="w-full h-56 object-contain bg-[#E6F1FB]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#185FA5]/60 to-transparent flex items-center px-8">
              <div>
                <p className="text-white/80 text-sm font-medium uppercase tracking-widest mb-1">Dolphin Hub Fleet</p>
                <h3 className="text-white text-2xl font-extrabold drop-shadow">Ride Your Way</h3>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — TIMELINE */}
        <section className="mb-20">
          <h2 className="text-[24px] font-bold text-slate-900 text-center mb-12">Our Journey</h2>
          
          <div className="relative border-l-2 border-[#E6F1FB] ml-4 md:ml-0 md:w-full md:flex md:flex-col md:items-center">
            {/* Desktop Center Line */}
            <div className="hidden md:block absolute h-full w-[2px] bg-[#E6F1FB] left-1/2 transform -translate-x-1/2"></div>
            
            {/* 2025 Early */}
            <div className="relative pl-8 md:pl-0 mb-8 md:w-full md:flex md:justify-between md:items-center w-full">
              <div className="hidden md:block md:w-5/12 text-right pr-8">
                <h3 className="text-[20px] font-bold text-slate-900 mb-1">Dolphin Hub founded</h3>
                <p className="text-slate-600 text-sm">First 2 bikes added.</p>
              </div>
              <div className="absolute left-[-9px] top-0 md:static md:w-2/12 flex justify-center z-10">
                <div className="w-[20px] h-[20px] rounded-full bg-[#185FA5] border-4 border-white shadow-sm ring-2 ring-[#E6F1FB]"></div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 md:w-5/12 md:text-left text-left">
                <div className="text-brand-accent font-bold text-sm mb-1">Early 2025</div>
                <h3 className="text-[16px] font-bold text-slate-900 mb-1 md:hidden">Dolphin Hub founded</h3>
                <p className="text-slate-600 text-sm md:hidden">First 2 bikes added.</p>
              </div>
            </div>

            {/* 2025 Late */}
            <div className="relative pl-8 md:pl-0 mb-8 md:w-full md:flex md:justify-between md:items-center md:flex-row-reverse w-full">
              <div className="hidden md:block md:w-5/12 text-left pl-8">
                <h3 className="text-[20px] font-bold text-slate-900 mb-1">Service Expansion</h3>
                <p className="text-slate-600 text-sm">Added printing & lamination services.</p>
              </div>
              <div className="absolute left-[-9px] top-0 md:static md:w-2/12 flex justify-center z-10">
                <div className="w-[20px] h-[20px] rounded-full bg-[#185FA5] border-4 border-white shadow-sm ring-2 ring-[#E6F1FB]"></div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 md:w-5/12 md:text-right text-left">
                <div className="text-brand-accent font-bold text-sm mb-1">Late 2025</div>
                <h3 className="text-[16px] font-bold text-slate-900 mb-1 md:hidden">Service Expansion</h3>
                <p className="text-slate-600 text-sm md:hidden">Added printing & lamination services.</p>
              </div>
            </div>

            {/* 2026 */}
            <div className="relative pl-8 md:pl-0 mb-8 md:w-full md:flex md:justify-between md:items-center w-full">
              <div className="hidden md:block md:w-5/12 text-right pr-8">
                <h3 className="text-[20px] font-bold text-slate-900 mb-1">Fleet Growth</h3>
                <p className="text-slate-600 text-sm">Grew fleet to 5 bikes. 200+ bookings completed.</p>
              </div>
              <div className="absolute left-[-9px] top-0 md:static md:w-2/12 flex justify-center z-10">
                <div className="w-[20px] h-[20px] rounded-full bg-[#185FA5] border-4 border-white shadow-sm ring-2 ring-[#E6F1FB]"></div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 md:w-5/12 md:text-left text-left">
                <div className="text-brand-accent font-bold text-sm mb-1">Jan 2026</div>
                <h3 className="text-[16px] font-bold text-slate-900 mb-1 md:hidden">Fleet Growth</h3>
                <p className="text-slate-600 text-sm md:hidden">Grew fleet to 5 bikes. 200+ bookings completed.</p>
              </div>
            </div>

            {/* 2026 Online */}
            <div className="relative pl-8 md:pl-0 md:w-full md:flex md:justify-between md:items-center md:flex-row-reverse w-full">
              <div className="hidden md:block md:w-5/12 text-left pl-8">
                <h3 className="text-[20px] font-bold text-slate-900 mb-1">Online Era</h3>
                <p className="text-slate-600 text-sm">Launched online booking. 500+ happy riders.</p>
              </div>
              <div className="absolute left-[-9px] top-0 md:static md:w-2/12 flex justify-center z-10">
                <div className="w-[20px] h-[20px] rounded-full bg-[#185FA5] border-4 border-white shadow-sm ring-2 ring-[#E6F1FB]"></div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 md:w-5/12 md:text-right text-left">
                <div className="text-brand-accent font-bold text-sm mb-1">May 2026</div>
                <h3 className="text-[16px] font-bold text-slate-900 mb-1 md:hidden">Online Era</h3>
                <p className="text-slate-600 text-sm md:hidden">Launched online booking. 500+ happy riders.</p>
              </div>
            </div>
            
          </div>
        </section>

        {/* SECTION 5 — CTA */}
        <section className="bg-gradient-to-r from-[#185FA5] to-[#0C447C] rounded-2xl p-10 text-center shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-white/5 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
          <div className="relative z-10">
            <h2 className="text-[28px] font-bold text-white mb-3 drop-shadow-sm">Ready to Ride?</h2>
            <p className="text-white/80 text-[16px] mb-8 max-w-md mx-auto">
              Browse our fleet and book your bike in seconds.
            </p>
            <Link 
              to="/book" 
              className="inline-flex items-center gap-2 bg-white text-[#185FA5] px-8 py-4 rounded-full font-bold text-[16px] hover:shadow-lg hover:bg-gray-50 transition-all active:scale-95"
            >
              Book Now &rarr;
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
