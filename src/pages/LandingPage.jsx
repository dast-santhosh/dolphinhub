import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Bike, Shield, Zap, Ticket, Handshake, Star, Printer, Phone, MessageCircle, AlertTriangle, ChevronDown, MapPin, UserCheck, CreditCard, FileText, Fuel, HardHat, Ban, Map, PhoneCall, Clock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { subscribeToBikes } from '../firebase/bikeService';
import { getAllBlogs } from '../firebase/blogService';
import BikeCard from '../components/BikeCard';
import BlogCard from '../components/BlogCard';

const LandingPage = () => {
  const [featuredBikes, setFeaturedBikes] = useState([]);
  const [bikesLoading, setBikesLoading] = useState(true);
  const [blogs, setBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const unsubscribe = subscribeToBikes((bikesData) => {
      setFeaturedBikes(bikesData.slice(0, 3));
      setBikesLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    getAllBlogs().then(data => {
      setBlogs(data.slice(0, 3));
      setBlogsLoading(false);
    });
  }, []);

  const slides = featuredBikes.length > 0 ? [
    { id: 'opening', name: 'Dolphin Hub', tagline: 'Your Premium Fleet Awaits.', img: '/hero-fleet.png' },
    ...featuredBikes.map(b => ({
      id: b.id, name: b.name, tagline: `From ₹${b.pricePerDay}/day. No Deposit.`, img: b.imageUrl?.[0] || '/hero-bike.png'
    }))
  ] : [{ id: 'opening', name: 'Premium Fleet', tagline: 'Explore the City on Two Wheels.', img: '/hero-fleet.png' }];

  useEffect(() => {
    if (slides.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [slides.length]);

  const current = slides[currentSlide];

  return (
    <div className="bg-[#F0F4F8] min-h-screen font-sans w-full">
      <div className="mx-auto bg-[#F0F4F8] shadow-2xl relative overflow-hidden">

        {/* ─── HERO SLIDER ─── */}
        <section id="home" className="flex flex-col items-center justify-center text-center px-4 min-h-[100dvh] bg-[#185FA5] pt-[80px] pb-12 relative overflow-hidden rounded-b-[40px] md:rounded-b-[60px] shadow-brand">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] bg-white/5 rounded-full blur-[80px]" />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 70, repeat: Infinity, ease: "linear" }} className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="flex flex-col items-center w-full z-10 pt-5 mt-8 md:mt-12"
            >
              <h1 className="text-5xl md:text-7xl font-black text-white mb-3 tracking-tight drop-shadow-lg">{current.name}</h1>
              <p className="max-w-xl text-lg md:text-xl text-white/80 mb-8 leading-relaxed font-medium">{current.tagline}</p>
              <Link to="/book" className="px-10 py-4 bg-[#FFC107] hover:bg-[#FFD54F] text-slate-900 text-lg font-extrabold rounded-full shadow-[0_10px_25px_rgba(255,193,7,0.4)] active:scale-95 transition-all flex justify-center items-center mb-12">
                Claim Ride
              </Link>
              <motion.img
                initial={{ scale: 0.8, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
                src={current.img}
                alt={current.name}
                className="w-full max-w-sm md:max-w-2xl drop-shadow-[0_30px_30px_rgba(0,0,0,0.3)] z-10 rounded-[32px] object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
            {slides.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`transition-all duration-300 rounded-full ${currentSlide === idx ? 'w-8 h-2.5 bg-[#FFC107]' : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'}`}
                aria-label={`Go to slide ${idx + 1}: ${s.name}`}
              />
            ))}
          </div>
        </section>

        {/* ─── STATS STRIP ─── */}
        <section className="bg-white border-b border-gray-200 py-4 shadow-sm relative z-20">
          <div className="flex gap-8 overflow-x-auto px-6 hide-scrollbar items-center justify-between md:justify-around">
            {[
              ['500+', 'Happy Riders'],
              ['5', 'Bikes'],
              ['Est. 2025', 'Founded'],
              ['Daily', 'Open 8AM–8PM'],
            ].map(([val, label], i, arr) => (
              <div key={label} className="flex items-center gap-8">
                <div className="flex flex-col items-center flex-shrink-0">
                  <span className="text-[18px] font-bold text-[#185FA5]">{val}</span>
                  <span className="text-[12px] text-gray-500 font-medium">{label}</span>
                </div>
                {i < arr.length - 1 && <div className="w-[1px] h-8 bg-gray-200 flex-shrink-0" />}
              </div>
            ))}
          </div>
        </section>

        {/* ─── FEATURED BIKES ─── */}
        <section className="py-12 px-4 md:px-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[20px] font-bold text-gray-900">Our Fleet</h2>
            <Link to="/book" className="text-[#185FA5] text-[14px] font-semibold hover:underline flex items-center">
              Browse all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-6 -mx-4 px-4 md:mx-0 md:px-0">
            {bikesLoading
              ? [1, 2, 3].map(i => (
                <div key={i} className="min-w-[280px] w-[280px] h-[300px] bg-white rounded-xl animate-pulse shrink-0 border border-slate-100 shadow-sm">
                  <div className="h-[150px] bg-slate-200 rounded-t-xl" />
                  <div className="p-4"><div className="h-4 bg-slate-200 rounded w-1/2 mb-2" /><div className="h-3 bg-slate-200 rounded w-1/3" /></div>
                </div>
              ))
              : featuredBikes.map(bike => (
                <div key={bike.id} className="min-w-[280px] w-[280px] shrink-0">
                  <BikeCard bike={bike} />
                </div>
              ))
            }
          </div>
          <div className="text-center mt-4">
            <Link to="/book" className="inline-block bg-white text-[#185FA5] border-2 border-[#185FA5] rounded-xl px-8 py-3 font-bold text-[14px] hover:bg-slate-50 active:scale-95 transition-all w-full sm:w-auto shadow-sm hover:shadow-brand">
              View Full Fleet
            </Link>
          </div>
        </section>

        {/* ─── HOW IT WORKS ─── */}
        <section className="py-12 bg-white px-4 md:px-8 border-y border-gray-100 relative">
          <h2 className="text-[20px] font-bold text-center text-gray-900 mb-8">Book in 3 Steps</h2>
          <div className="relative max-w-[600px] mx-auto">
            <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-[4px] border-t-2 border-dashed border-gray-300 z-0 overflow-hidden">
              <div className="h-[4px] w-full bg-[#185FA5] animate-road transform origin-left" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              <StepCard number="1" title="Choose your bike" desc="Find the perfect ride to match your style." />
              <StepCard number="2" title="Enter your details" desc="Secure your booking in less than 60 seconds." />
              <StepCard number="3" title="Get your ticket" desc="Instantly download your access pass and go." />
            </div>
          </div>
        </section>

        {/* ─── WHY CHOOSE US ─── */}
        <section className="py-12 px-4 md:px-8">
          <h2 className="text-[20px] font-bold text-center text-gray-900 mb-8">Why Choose Us</h2>
          <div className="grid grid-cols-2 gap-4">
            <FeatureCard icon={<Shield className="text-[#185FA5]" size={24} />} title="No Login Required" />
            <FeatureCard icon={<Zap className="text-[#185FA5]" size={24} />} title="Instant Confirmation" />
            <FeatureCard icon={<Ticket className="text-[#185FA5]" size={24} />} title="Download Ticket" />
            <FeatureCard icon={<Handshake className="text-[#185FA5]" size={24} />} title="Pay at Pickup" />
          </div>
        </section>

        {/* ─── PRE-DRIVING RULES ─── */}
        <section className="py-12 px-4 md:px-8 bg-[#0a1628]">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-[#185FA5]/30 text-[#4A9EFF] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Before You Ride</span>
          </div>
          <h2 className="text-[24px] font-bold text-white mb-2">Pre-Driving Rules</h2>
          <p className="text-white/60 text-sm mb-7">Please read and comply with these requirements before collecting your vehicle.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { icon: <UserCheck size={20} className="text-[#4A9EFF]" />, rule: 'Age 18 or above', detail: 'Only riders aged 18 years and above are permitted to rent any vehicle from Dolphin Hub.' },
              { icon: <CreditCard size={20} className="text-[#4A9EFF]" />, rule: 'Valid Driving Licence', detail: 'A valid, original Driving Licence for the relevant vehicle category (LMV/MCWG) is mandatory at pickup.' },
              { icon: <FileText size={20} className="text-[#4A9EFF]" />, rule: 'Aadhaar Card Required', detail: 'Original Aadhaar Card or a clear photocopy must be submitted as identity proof at the time of collection.' },
              { icon: <Fuel size={20} className="text-[#4A9EFF]" />, rule: 'Return with Full Tank', detail: 'Vehicles must be returned with a full fuel tank. Shortfall will be charged at actuals.' },
              { icon: <HardHat size={20} className="text-[#4A9EFF]" />, rule: 'Wear a Helmet Always', detail: 'Riding without a helmet is strictly prohibited and violates traffic law. Helmets available at ₹100 extra.' },
              { icon: <Ban size={20} className="text-[#4A9EFF]" />, rule: 'No Alcohol / Substances', detail: 'Riding under the influence of alcohol, drugs, or any intoxicant is strictly forbidden and may result in legal action.' },
              { icon: <Map size={20} className="text-[#4A9EFF]" />, rule: 'Stay Within Tamil Nadu', detail: 'Vehicles may not be taken outside Tamil Nadu without prior written permission from Dolphin Hub.' },
              { icon: <PhoneCall size={20} className="text-[#4A9EFF]" />, rule: 'Report Issues Immediately', detail: 'Any breakdown, accident, or damage must be reported to us immediately via call or WhatsApp.' },
            ].map(({ icon, rule, detail }, i) => (
              <div key={i} className="flex items-start gap-4 bg-white/[0.05] border border-white/10 rounded-xl p-4 hover:bg-white/[0.08] transition-colors">
                <div className="bg-[#185FA5]/30 p-2.5 rounded-lg mt-0.5 shrink-0">{icon}</div>
                <div>
                  <div className="font-bold text-white text-sm mb-1">{rule}</div>
                  <p className="text-white/60 text-[13px] leading-relaxed">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── SERVICES PREVIEW ─── */}
        <section className="py-12 px-4 md:px-8 bg-[#F8FAFC] border-y border-slate-200">
          <h2 className="text-[24px] font-bold text-center text-gray-900 mb-8">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/services" className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-l-[#185FA5] border border-slate-100 flex items-start gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all group">
              <div className="bg-[#E6F1FB] p-3 rounded-xl shrink-0">
                <Bike size={28} className="text-[#185FA5]" />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-[16px] text-slate-900 mb-1">Bike Rentals</h3>
                <p className="text-[13px] text-slate-500 mb-3">Hourly & daily. 5 bikes. Book online.</p>
                <span className="text-[#185FA5] font-bold text-[13px] group-hover:underline inline-flex items-center gap-1">
                  Explore <ChevronRight size={14} />
                </span>
              </div>
            </Link>
            <Link to="/services" className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-l-[#185FA5] border border-slate-100 flex items-start gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all group">
              <div className="bg-[#E6F1FB] p-3 rounded-xl shrink-0">
                <Printer size={28} className="text-[#185FA5]" />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-[16px] text-slate-900 mb-1">Printing Services</h3>
                <p className="text-[13px] text-slate-500 mb-3">Fast prints, lamination & more.</p>
                <span className="text-[#185FA5] font-bold text-[13px] group-hover:underline inline-flex items-center gap-1">
                  Learn More <ChevronRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        <section className="py-12 bg-[#0a1628] px-4 md:px-8">
          <h2 className="text-[20px] font-bold text-white mb-6 uppercase tracking-wide">What Riders Say</h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 md:mx-0 md:px-0">
            <TestimonialCard text="The booking process was incredibly smooth. No apps to download, just got my ticket and picked up the bike!" name="Arun Kumar" loc="Karaikudi" />
            <TestimonialCard text="Best rates in town. The Activa I rented was in excellent condition. Highly recommend Dolphin Hub." name="Muthu Selvam" loc="Karaikudi" />
            <TestimonialCard text="Very professional. I loved that I didn't have to pay anything upfront. Just booked and picked it up." name="Karthik Raja" loc="Karaikudi" />
          </div>
        </section>

        {/* ─── WHO WE RIDE FOR — ALTERNATING SLIDES ─── */}
        {[
          { img: '/Daily-Commuters.png',   title: 'Daily Commuters',     desc: 'Beat the traffic every day. Rent a scooter or commuter bike by the hour — perfect for office runs, errands, and short city hops.', bg: '#185FA5', text: '#fff', accent: '#FFC107', imgPos: 'right' },
          { img: '/Motor-bike-riding-1.png', title: 'Adventure Riders', desc: 'Hit the open road on a Royal Enfield Bullet or Himalayan. Feel the wind, own the highway, and create stories worth telling.', bg: '#0a1628', text: '#fff', accent: '#4A9EFF', imgPos: 'left' },
          { img: '/Local-Residents.png',   title: 'Local Residents',     desc: "Karaikudi is yours to explore. Whether it's a temple visit, a market run, or a weekend trip — we have your ride ready.", bg: '#F8FAFC', text: '#1a1a1a', accent: '#185FA5', imgPos: 'right' },
          { img: '/scooty-riding.webp',    title: 'First-Time Riders',   desc: 'Never rented before? Our team guides you through the process. Easy booking, zero deposit, and no hidden fees.', bg: '#185FA5', text: '#fff', accent: '#FFC107', imgPos: 'left' },
          { img: '/Tourists-Visitors.png', title: 'Tourists & Visitors',  desc: 'Explore the Chettinad region, ancient mansions, and hidden temples at your own pace. Rent from Karaikudi, ride everywhere.', bg: '#0a1628', text: '#fff', accent: '#4A9EFF', imgPos: 'right' },
          { img: '/683d43f3873009629acae620_1748845555916.jpg', title: 'College Students', desc: 'Affordable hourly rentals for campus-to-campus commutes. Show your student ID and enjoy special student-friendly rates.', bg: '#F8FAFC', text: '#1a1a1a', accent: '#185FA5', imgPos: 'left' },
        ].map(({ img, title, desc, bg, text, accent, imgPos }, i) => (
          <div key={i} style={{ background: bg, color: text }} className="relative overflow-hidden">
            <div className={`flex flex-col ${imgPos === 'right' ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}>
              {/* Text side */}
              <div className="flex-1 px-6 py-10 md:px-10 md:py-14 z-10">
                <span style={{ color: accent }} className="text-xs font-bold uppercase tracking-widest mb-2 block flex items-center gap-1.5"><Bike size={11}/> Dolphin Hub</span>
                <h3 style={{ color: text }} className="text-[26px] md:text-[32px] font-extrabold leading-tight mb-4">{title}</h3>
                <div style={{ background: accent, height: 3, width: 48, borderRadius: 2 }} className="mb-4" />
                <p style={{ color: bg === '#F8FAFC' ? '#555' : 'rgba(255,255,255,0.75)' }} className="text-[14px] leading-relaxed mb-7 max-w-xs">{desc}</p>
                <Link to="/book" style={{ background: accent, color: bg === '#F8FAFC' ? '#fff' : '#0a1628' }} className="inline-flex items-center gap-2 font-bold px-6 py-3 rounded-full text-sm hover:opacity-90 active:scale-95 transition-all">
                  Book Now <ChevronRight size={16}/>
                </Link>
              </div>
              {/* Image side */}
              <div className="w-full md:w-[45%] h-52 md:h-72 overflow-hidden flex-shrink-0 relative">
                <img src={img} alt={`${title} riding with Dolphin Hub`} className="w-full h-full object-cover" />
                <div style={{ background: `linear-gradient(${imgPos==='right' ? '90deg' : '270deg'}, ${bg} 0%, transparent 60%)` }} className="absolute inset-0 hidden md:block" />
              </div>
            </div>
          </div>
        ))}

        {/* ─── LATEST BLOGS PREVIEW ─── */}
        <section className="py-12 px-4 md:px-8 bg-white border-t border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[20px] font-bold text-gray-900">From Our Blog</h2>
            <Link to="/blogs" className="text-[#185FA5] text-[14px] font-semibold hover:underline flex items-center">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 md:mx-0 md:px-0 justify-center">
            {blogsLoading
              ? [1, 2, 3].map(i => (
                <div key={i} className="min-w-[260px] w-[260px] h-[340px] bg-white rounded-xl animate-pulse shrink-0 border border-slate-100 shadow-sm">
                  <div className="h-[150px] bg-slate-200 rounded-t-xl" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-3 bg-slate-200 rounded w-full" />
                    <div className="h-3 bg-slate-200 rounded w-5/6" />
                  </div>
                </div>
              ))
              : blogs.length > 0
                ? blogs.map(blog => (
                  <div key={blog.id} className="min-w-[260px] w-[260px] shrink-0">
                    <BlogCard blog={blog} />
                  </div>
                ))
                : (
                  <div className="text-slate-400 text-sm py-8">No blog posts yet. Check back soon!</div>
                )
            }
          </div>
        </section>

        {/* ─── FAQ SECTION ─── */}
        <section className="py-12 px-4 md:px-8 bg-white border-t border-slate-100">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left */}
            <div className="md:w-2/5">
              <span className="inline-flex items-center gap-1.5 border border-slate-200 rounded-full px-3 py-1 text-xs font-bold text-slate-600 mb-4"><Bike size={12}/> FAQ's</span>
              <h2 className="text-[24px] font-extrabold text-slate-900 leading-tight mb-3">
                Frequently <span className="text-[#185FA5]">Asked</span><br/>Questions
              </h2>
              <p className="text-slate-500 text-[13px] leading-relaxed mb-7">Renting a bike at Dolphin Hub is simple, fast, and transparent. Here are the most common questions from our riders.</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-slate-200 rounded-xl p-3 text-center">
                  <div className="flex justify-center mb-1"><Clock size={20} className="text-[#185FA5]" /></div>
                  <div className="font-bold text-slate-800 text-xs">8AM–8PM Support</div>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 text-center">
                  <div className="flex justify-center mb-1"><Star size={20} className="text-yellow-500" fill="currentColor" /></div>
                  <div className="font-bold text-slate-800 text-xs">5 Star Rating</div>
                </div>
              </div>
            </div>
            {/* Right */}
            <div className="md:w-3/5 space-y-2">
              {[
                { q: 'What documents do I need to rent a bike?', a: 'You need a valid original Driving Licence (LMV/MCWG), your original Aadhaar Card (or clear photocopy), and you must be 18 years or older. Our team will verify these at the time of pickup.' },
                { q: 'Is a deposit required to book?', a: 'No cash deposit is required. You simply book your bike online or via WhatsApp and pay at the time of pickup. Completely hassle-free.' },
                { q: 'How long can I rent a bike for?', a: 'We offer flexible hourly, half-day, full-day, and multi-day rental plans. Contact us for weekly or monthly rates.' },
                { q: 'Are helmets provided?', a: 'Yes! Helmets are available for rent at just ₹100 extra per booking. We strongly encourage all riders to wear one at all times.' },
                { q: 'What happens if the bike breaks down?', a: 'Call us immediately. Minor breakdowns are covered by us at no charge if the fault is mechanical and not caused by the rider. Our team will assist you promptly.' },
                { q: 'Can I take the bike outside Karaikudi?', a: 'Yes, within Tamil Nadu. Taking the vehicle outside Tamil Nadu requires prior approval from our team. Please let us know your travel plans in advance.' },
              ].map(({ q, a }, i) => <FaqItem key={i} q={q} a={a} />)}
            </div>
          </div>
        </section>

        {/* ─── DAMAGE POLICY ─── */}
        <section className="py-12 px-4 md:px-8 bg-white border-t border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-orange-100 p-2.5 rounded-xl">
              <AlertTriangle size={22} className="text-orange-500" />
            </div>
            <h2 className="text-[20px] font-bold text-gray-900">Vehicle Damage Policy</h2>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 mb-4">
            <p className="text-slate-700 text-[14px] leading-relaxed mb-3">
              At Dolphin Hub, we maintain our fleet to the highest standards. Before every rental, the vehicle is inspected and any existing damage is noted. We kindly ask all riders to treat the vehicle with care.
            </p>
            <p className="text-slate-700 text-[14px] leading-relaxed">
              <strong className="text-orange-700">If the vehicle is returned with new damage</strong> — including scratches, dents, broken parts, or mechanical issues caused during the rental period — the customer will be liable to cover the full cost of repair.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
              <div className="text-orange-500 font-bold text-sm uppercase tracking-wider mb-1">Minor Damage</div>
              <p className="text-slate-600 text-[13px] leading-relaxed">Small scratches or cosmetic scuffs — assessed and charged at actuals based on repair quote.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
              <div className="text-red-500 font-bold text-sm uppercase tracking-wider mb-1">Major Damage</div>
              <p className="text-slate-600 text-[13px] leading-relaxed">Structural damage, broken mirrors, lights, or body panels — full workshop repair cost charged to the customer.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
              <div className="text-purple-600 font-bold text-sm uppercase tracking-wider mb-1">Accident / Total Loss</div>
              <p className="text-slate-600 text-[13px] leading-relaxed">In case of a major accident, the customer is responsible for repair or replacement costs as per current market value.</p>
            </div>
          </div>
          <p className="text-slate-500 text-[12px] mt-4 text-center italic">
            Pre-rental inspection photos are taken by our team. Any disputes are settled based on these records.
          </p>
        </section>

        {/* ─── QUICK CONTACT STRIP + MAP ─── */}
        <section className="py-10 px-4 md:px-8 bg-[#E6F1FB] border-t border-blue-100 text-center">
          <p className="text-slate-600 font-medium mb-5 text-[15px]">Have a question?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 font-bold px-7 py-3.5 rounded-full shadow-sm hover:shadow-md hover:bg-slate-50 transition-all border border-slate-200">
              <Phone size={18} className="text-[#185FA5]" /> Call Us
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-7 py-3.5 rounded-full shadow-sm hover:shadow-md hover:bg-[#1DA851] transition-all">
              <MessageCircle size={18} /> WhatsApp
            </Link>
          </div>
          {/* Embedded Google Map */}
          <div className="rounded-2xl overflow-hidden shadow-md border border-blue-200">
            <iframe
              title="Dolphin Hub on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.3!2d78.7917646!3d10.10101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0067868cd133f7%3A0x57c0805dd5a252a6!2sDolphin%20Hub!5e0!3m2!1sen!2sin!4v1715600000000!5m2!1sen!2sin"
              width="100%"
              height="260"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a href="https://maps.app.goo.gl/placeholder" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-[#185FA5] font-bold text-sm hover:underline">
            <MapPin size={14}/> Open in Google Maps
          </a>
        </section>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes roadAnim {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(1); }
          100% { transform: scaleX(0); transform-origin: right; }
        }
        .animate-road { animation: roadAnim 3s infinite; }
      `}} />
    </div>
  );
};

const StepCard = ({ number, title, desc }) => (
  <div className="bg-[#F0F4F8] p-6 rounded-xl text-center flex flex-col items-center">
    <div className="w-10 h-10 bg-[#185FA5] text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 shadow-brand">{number}</div>
    <h3 className="font-bold text-[16px] text-slate-900 mb-2">{title}</h3>
    <p className="text-[13px] text-slate-500">{desc}</p>
  </div>
);

const FeatureCard = ({ icon, title }) => (
  <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center hover:border-[#185FA5]/30 hover:shadow-brand transition-all">
    <div className="bg-[#E6F1FB] p-3 rounded-full mb-3">{icon}</div>
    <h3 className="font-bold text-[14px] text-slate-900">{title}</h3>
  </div>
);

const TestimonialCard = ({ text, name, loc }) => (
  <div className="bg-white p-6 rounded-xl min-w-[280px] w-[280px] shrink-0 shadow-sm border border-slate-50">
    <div className="flex gap-1 mb-4 text-yellow-400">
      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
    </div>
    <p className="text-[14px] text-gray-600 mb-6 italic leading-relaxed">"{text}"</p>
    <div>
      <h4 className="font-bold text-[14px] text-gray-900">{name}</h4>
      <p className="text-[12px] text-gray-400">{loc}</p>
    </div>
  </div>
);

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-4 py-4 bg-white flex justify-between items-center hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-[14px] text-slate-800 pr-4">{q}</span>
        <ChevronDown size={18} className={`text-[#185FA5] transition-transform duration-300 shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`px-4 bg-slate-50 overflow-hidden transition-all duration-300 ${open ? 'max-h-48 py-4 border-t border-gray-100 opacity-100' : 'max-h-0 py-0 opacity-0'}`}>
        <p className="text-[13px] text-slate-600 leading-relaxed">{a}</p>
      </div>
    </div>
  );
};

export default LandingPage;

