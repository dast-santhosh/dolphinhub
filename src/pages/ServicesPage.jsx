import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bike, Printer, CheckCircle2, Search, Calendar, FileText, Ticket, ChevronDown, ChevronUp, MapPin } from 'lucide-react';

const ServicesPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Do I need to pay online?",
      a: "No online payment is required during the initial booking process. You can simply book your preferred vehicle through our platform and make the payment directly when you arrive to collect the vehicle."
    },
    {
      q: "What documents do I need for bike rental?",
      a: "A valid original Driving License is mandatory for renting any of our vehicles. We require you to present the physical copy of your license at the time of pickup for identity and authorization verification."
    },
    {
      q: "Do you offer monthly rentals?",
      a: "Monthly and long-term rental availability depends heavily on our current fleet capacity and seasonal demand. If you are interested in a long-term arrangement, we recommend reaching out to us directly to discuss custom pricing and availability."
    },
    {
      q: "Are helmets provided with bike rentals?",
      a: "Yes, helmets are available as an add-on. A nominal fee of ₹100 will be charged for a helmet. Additionally, if you require the vehicle to be picked up from or dropped off at your custom location, an extra convenience charge of ₹100 will apply."
    }
  ];

  const pricingData = [
    { name: "Honda Activa 5G", type: "Scooter", hour: "₹50", day: "₹400", avail: "Available" },
    { name: "Hero Super Splendor", type: "Commuter", hour: "₹60", day: "₹500", avail: "Available" },
    { name: "Bajaj Pulsar 150", type: "Sports", hour: "₹80", day: "₹700", avail: "Available" },
    { name: "Royal Enfield Bullet 350", type: "Classic", hour: "₹120", day: "₹1000", avail: "Limited", popular: true },
    { name: "Royal Enfield Himalayan", type: "Adventure", hour: "₹150", day: "₹1200", avail: "Available" },
  ];

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* SECTION 1 — HERO */}
      <section className="bg-gradient-to-br from-[#0a1628] to-[#185FA5] py-[80px] px-5 text-center mt-[70px] md:mt-[80px]">
        <div className="max-w-[860px] mx-auto">
          <div className="text-white/50 text-sm font-medium mb-4 tracking-wide">
            <Link to="/" className="hover:text-white transition-colors">Home</Link> &gt; Services
          </div>
          <h1 className="text-[36px] font-bold text-white leading-tight mb-4 drop-shadow-md">
            Our Services
          </h1>
          <p className="text-[16px] text-white/70 max-w-lg mx-auto leading-relaxed">
            Bike rentals for every rider. Printing for every need.
          </p>
        </div>
      </section>

      <div className="max-w-[860px] mx-auto px-5 pb-20">
        {/* SECTION 2 — SERVICE CATEGORIES */}
        <section className="-mt-12 mb-20 relative z-10 space-y-6">
          {/* Card A — Bike Rentals */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden border-l-4 border-l-[#185FA5] hover:shadow-lg transition-shadow">
            {/* Black background image */}
            <div className="relative h-48 overflow-hidden bg-black flex items-center justify-center">
              <img src="/hero-fleet.png" alt="Our Bike Fleet" className="w-full h-full object-contain opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <span className="absolute bottom-3 left-4 text-white font-bold text-sm drop-shadow tracking-wide">Our Vehicle Fleet</span>
            </div>
            {/* Content below image */}
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[#E6F1FB] p-3 rounded-xl shrink-0">
                  <Bike className="text-[#185FA5]" size={28} />
                </div>
                <div>
                  <h2 className="text-[20px] font-bold text-[#185FA5]">Bike Rentals</h2>
                  <p className="text-slate-500 text-sm">Hourly and daily rentals for every rider.</p>
                </div>
              </div>
              {/* Vehicle list — clean row layout */}
              <div className="divide-y divide-slate-100 mb-5">
                {pricingData.map((bike, i) => (
                  <div key={i} className="flex items-center gap-3 py-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#E6F1FB] flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 size={13} className="text-[#185FA5]" />
                    </div>
                    <span className="font-semibold text-slate-800 text-sm flex-grow">{bike.name}</span>
                    <span className="text-slate-400 text-xs font-medium bg-slate-100 px-2 py-0.5 rounded-full">{bike.type}</span>
                  </div>
                ))}
              </div>
              <Link to="/book" className="inline-block border-2 border-[#185FA5] text-[#185FA5] font-bold px-6 py-2.5 rounded-full hover:bg-[#185FA5] hover:text-white transition-colors text-sm">
                Browse All Bikes &rarr;
              </Link>
            </div>
          </div>

          {/* Card B — Printing Services */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden border-l-4 border-l-[#22c55e] hover:shadow-lg transition-shadow">
            <div className="relative h-44 overflow-hidden bg-green-50">
              <img src="/public/Print-Service.png" alt="Printing Services" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 to-transparent"></div>
              <span className="absolute bottom-3 left-4 text-white font-bold text-sm drop-shadow">Our Print Shop</span>
            </div>
            <div className="p-7">
              <div className="flex items-start gap-5">
                <div className="bg-green-50 p-4 rounded-xl shrink-0">
                  <Printer className="text-[#22c55e]" size={40} />
                </div>
                <div className="flex-grow">
                  <h2 className="text-[20px] font-bold text-[#22c55e] mb-2">Printing & Document Services</h2>
                  <p className="text-slate-600 text-sm mb-5 leading-relaxed">
                    Fast and affordable printing for all your personal and business needs.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    {['Black & White Printing', 'Colour Printing', 'Lamination (A4, A3)', 'Document Scanning', 'Photocopying', 'Spiral Binding'].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                        <CheckCircle2 size={16} className="text-[#22c55e] shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link to="/contact" className="inline-block border-2 border-[#22c55e] text-[#22c55e] font-bold px-6 py-2.5 rounded-full hover:bg-[#22c55e] hover:text-white transition-colors text-sm">
                      Get in Touch &rarr;
                    </Link>
                    <a href="https://share.google/uXRDfVKgu8cl0U4VI" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 font-medium text-sm px-4 py-2.5">
                      <MapPin size={16} /> Location Map
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — BIKE PRICING TABLE */}
        <section className="mb-20">
          <h2 className="text-[24px] font-bold text-slate-900 text-center mb-8">Bike Rental Pricing</h2>
          <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="p-4 font-bold border-b border-slate-200">Bike Name</th>
                  <th className="p-4 font-bold border-b border-slate-200">Type</th>
                  <th className="p-4 font-bold border-b border-slate-200">Per Hour</th>
                  <th className="p-4 font-bold border-b border-slate-200">Per Day</th>
                  <th className="p-4 font-bold border-b border-slate-200">Availability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pricingData.map((bike, i) => (
                  <tr key={i} className={`hover:bg-slate-50 transition-colors ${bike.popular ? 'bg-blue-50/30' : ''}`}>
                    <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                      {bike.name}
                      {bike.popular && <span className="bg-[#185FA5] text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wide">Most Popular</span>}
                    </td>
                    <td className="p-4 text-slate-500 text-sm">{bike.type}</td>
                    <td className="p-4 font-semibold text-[#185FA5]">{bike.hour}</td>
                    <td className="p-4 font-semibold text-[#185FA5]">{bike.day}</td>
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${bike.avail === 'Available' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {bike.avail}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 4 — HOW BIKE RENTAL WORKS */}
        <section className="mb-20">
          <h2 className="text-[24px] font-bold text-slate-900 text-center mb-10">How It Works</h2>
          <div className="relative flex flex-col md:flex-row justify-between gap-8 md:gap-4">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-slate-200 z-0"></div>

            <div className="relative z-10 flex flex-col items-center text-center w-full md:w-1/4">
              <div className="w-16 h-16 bg-white border-2 border-[#185FA5] rounded-full flex items-center justify-center mb-4 shadow-sm text-[#185FA5]">
                <Search size={24} />
              </div>
              <div className="font-bold text-slate-900 mb-1">1. Browse Bikes</div>
              <p className="text-slate-500 text-sm">Pick your perfect ride</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center w-full md:w-1/4">
              <div className="w-16 h-16 bg-white border-2 border-[#185FA5] rounded-full flex items-center justify-center mb-4 shadow-sm text-[#185FA5]">
                <Calendar size={24} />
              </div>
              <div className="font-bold text-slate-900 mb-1">2. Select Dates</div>
              <p className="text-slate-500 text-sm">Choose start and end date</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center w-full md:w-1/4">
              <div className="w-16 h-16 bg-white border-2 border-[#185FA5] rounded-full flex items-center justify-center mb-4 shadow-sm text-[#185FA5]">
                <FileText size={24} />
              </div>
              <div className="font-bold text-slate-900 mb-1">3. Enter Details</div>
              <p className="text-slate-500 text-sm">Name, phone, license</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center w-full md:w-1/4">
              <div className="w-16 h-16 bg-[#185FA5] text-white rounded-full flex items-center justify-center mb-4 shadow-md ring-4 ring-[#E6F1FB]">
                <Ticket size={24} />
              </div>
              <div className="font-bold text-slate-900 mb-1">4. Get Ticket</div>
              <p className="text-slate-500 text-sm">Download and ride</p>
            </div>
          </div>
        </section>

        {/* SECTION 5 — FAQ */}
        <section className="mb-20 max-w-2xl mx-auto">
          <h2 className="text-[24px] font-bold text-slate-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-200 rounded-xl bg-white overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 font-bold text-slate-800 flex justify-between items-center hover:bg-slate-50 transition-colors"
                >
                  {faq.q}
                  {openFaq === index ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                </button>
                <div
                  className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-48 py-4 border-t border-slate-100 opacity-100' : 'max-h-0 py-0 opacity-0'
                    }`}
                >
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6 — CTA */}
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

export default ServicesPage;
