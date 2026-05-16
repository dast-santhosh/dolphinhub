import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebase';

const blogs = [
  // ─── TRAVEL ───
  {
    title: "Top 5 Scenic Rides Near Karaikudi You Must Try",
    slug: "top-5-scenic-rides-near-karaikudi",
    category: "Travel",
    excerpt: "Discover the most breathtaking routes you can explore on a rented bike this weekend — from Chettinad mansions to coastal roads.",
    coverImage: "/Motor-bike-riding-1.png",
    readTime: "5 min read",
    author: "Dolphin Hub Team",
    content: `<p>Karaikudi, the heart of Chettinad, is more than just a cultural destination — it's a two-wheeler paradise. With wide roads, minimal traffic outside the city, and stunning landscapes, it's the perfect base for a weekend ride.</p>
<h2>1. Karaikudi → Thiruppathur (18 km)</h2>
<p>A smooth tarmac road through paddy fields and small Chettinad villages. The morning golden hour here is something else. Best done on a scooter or the Activa 5G.</p>
<h2>2. Karaikudi → Kanadukathan Mansion Loop (12 km)</h2>
<p>The famous Chettiar Mansions of Kanadukathan are a must-see. This loop takes you past 100-year-old heritage homes, ancient wells, and flowering courtyards.</p>
<h2>3. Karaikudi → Aranthangi (45 km)</h2>
<p>A slightly longer ride toward the coast. The road is largely flat and well-maintained — ideal for the Royal Enfield Bullet. You'll pass through small fishing villages and catch a glimpse of the Palk Bay.</p>
<h2>4. Karaikudi → Sivaganga (30 km)</h2>
<p>The historic Sivaganga fort town is a great day-trip destination. Ride through the Sivaganga district's lush greenery and visit the Pillayarpatti Karpaga Vinayagar Temple on the way.</p>
<h2>5. Karaikudi → Devakottai (22 km)</h2>
<p>A quiet coastal town famous for its Portuguese-era churches and scenic backwater views. The road meanders through Chettinad countryside before opening up near the waterways.</p>
<p><strong>Pro tip:</strong> Start early (by 7 AM) to avoid the afternoon heat. Carry water and a light snack. Most importantly — wear your helmet and carry your DL!</p>`
  },
  // ─── BIKES ───
  {
    title: "Royal Enfield Bullet 350 vs Himalayan: Which Should You Rent?",
    slug: "royal-enfield-bullet-350-vs-himalayan",
    category: "Bikes",
    excerpt: "Both are legends on Indian roads. But which Royal Enfield is right for your next Karaikudi adventure? We break it down.",
    coverImage: "/683d43f3873009629acae620_1748845555916.jpg",
    readTime: "4 min read",
    author: "Dolphin Hub Team",
    content: `<p>At Dolphin Hub, we get this question almost every day: <strong>"Should I rent the Bullet or the Himalayan?"</strong> Both are Royal Enfield icons. But they serve very different riders.</p>
<h2>Royal Enfield Bullet 350 — The Classic</h2>
<p>The Bullet is the bike that defined Indian motorcycling. Its signature thump, upright riding posture, and relaxed torque delivery make it perfect for:</p>
<ul>
  <li>City rides and town-to-town exploration</li>
  <li>Weekend leisure rides on smooth roads</li>
  <li>First-time Royal Enfield riders</li>
  <li>Photographers who want a classic, timeless backdrop</li>
</ul>
<p>The Bullet is lighter, more maneuverable, and easier to park in busy areas. At ₹1,000/day from Dolphin Hub, it's also the more economical choice.</p>
<h2>Royal Enfield Himalayan — The Adventure Tourer</h2>
<p>The Himalayan was built for one purpose: going everywhere. With a long-travel suspension, a comfortable upright seating position, and a windscreen, it handles:</p>
<ul>
  <li>Long highway runs (Karaikudi → Madurai → Kodaikanal)</li>
  <li>Unpaved roads and village tracks</li>
  <li>Overnight touring with luggage</li>
  <li>Riders who want maximum confidence at all speeds</li>
</ul>
<p>The Himalayan is heavier but far more capable off the beaten path. At ₹1,200/day, it's worth every rupee for a real adventure.</p>
<h2>Our Verdict</h2>
<p>If you're riding within Karaikudi and nearby districts — go Bullet. If you're planning a 200+ km loop through the hills or coast — go Himalayan. Either way, <a href="/book">book your ride here</a> and we'll have it ready for you!</p>`
  },
  // ─── TIPS ───
  {
    title: "10 Essential Bike Riding Tips for Beginners in Karaikudi",
    slug: "10-bike-riding-tips-beginners-karaikudi",
    category: "Tips",
    excerpt: "New to riding? Here are 10 practical tips to keep you safe, confident, and street-smart on Karaikudi's roads.",
    coverImage: "/scooty-riding.webp",
    readTime: "6 min read",
    author: "Dolphin Hub Team",
    content: `<p>Riding a bike for the first time or getting back on one after a break? We've put together the most practical tips from our experience helping hundreds of riders across Karaikudi.</p>
<h2>1. Always Wear a Helmet</h2>
<p>Non-negotiable. A helmet is the difference between a story and a tragedy. Rent one from us at just ₹100 if you don't have your own.</p>
<h2>2. Check the Bike Before You Ride</h2>
<p>Brakes, mirrors, horn, fuel, indicators — our team does a pre-ride inspection with you. Don't skip this.</p>
<h2>3. Start Slow</h2>
<p>Even if you're an experienced rider, take the first 5 minutes slow to get comfortable with the new bike's throttle response and braking distance.</p>
<h2>4. Know the Traffic Rules</h2>
<p>Karaikudi roads are generally calm, but town centre areas can get busy. Follow lane discipline, don't jump signals, and always give way to pedestrians.</p>
<h2>5. Keep Both Hands on the Handlebars</h2>
<p>Especially on unfamiliar roads. No mobile phones while riding — ever.</p>
<h2>6. Watch for Speed Bumps</h2>
<p>Tamil Nadu roads are famous for unmarked speed bumps. Slow down approaching any junction or school zone.</p>
<h2>7. Ride with the Flow of Traffic</h2>
<p>Don't try to overtake rashly on narrow village roads. Patience is the safest strategy.</p>
<h2>8. Stay Hydrated</h2>
<p>The Karaikudi heat is real. Carry water and take a break every 45–60 minutes on longer rides.</p>
<h2>9. Know Your Emergency Contacts</h2>
<p>Save the Dolphin Hub number before you leave. If anything happens on the road, call us first.</p>
<h2>10. Return on Time</h2>
<p>If you need to extend your rental, WhatsApp us early. We'll do our best to accommodate you — it's much easier to plan ahead!</p>`
  },
  // ─── NEWS ───
  {
    title: "Dolphin Hub Now Open: Karaikudi's First Online Bike Booking Platform Launches",
    slug: "dolphin-hub-launches-online-booking-karaikudi",
    category: "News",
    excerpt: "Dolphin Hub officially launches its online bike rental and printing services platform, making it the first fully digital rental service in Karaikudi.",
    coverImage: "/Daily-Commuters.png",
    readTime: "3 min read",
    author: "Dolphin Hub Team",
    content: `<p>We're thrilled to announce that <strong>Dolphin Hub</strong> — Karaikudi's first fully online bike rental and printing services platform — is now officially live and accepting bookings.</p>
<h2>What is Dolphin Hub?</h2>
<p>Dolphin Hub is a one-stop destination for residents and visitors in Karaikudi who need:</p>
<ul>
  <li>Hourly and daily bike rentals (no deposit, pay at pickup)</li>
  <li>Professional document printing, lamination, and scanning services</li>
  <li>Fast, app-free online booking through our website</li>
</ul>
<h2>Our Current Fleet</h2>
<p>We've launched with a carefully curated fleet of 5 bikes:</p>
<ul>
  <li>Honda Activa 5G — perfect for city commutes</li>
  <li>Hero Super Splendor — the reliable daily rider</li>
  <li>Bajaj Pulsar 150 — for sports riding enthusiasts</li>
  <li>Royal Enfield Bullet 350 — the classic choice</li>
  <li>Royal Enfield Himalayan — for adventure tourers</li>
</ul>
<h2>Why We Started</h2>
<p>Karaikudi has millions of tourists visiting every year for Chettinad culture, cuisine, and architecture. Yet there was no easy, trusted way to rent a bike without going through third-party apps with heavy charges and deposits. We built Dolphin Hub to fix that.</p>
<p>Our booking takes less than 2 minutes. You get a confirmation ticket. You come in, show your DL and Aadhaar, and you're on the road. Simple.</p>
<h2>Visit Us</h2>
<p>Find us on Google Maps by searching <strong>"Dolphin Hub Karaikudi"</strong> or <a href="/contact">contact us here</a>. We're open every day from 8 AM to 8 PM.</p>`
  },
  // ─── TRAVEL ───
  {
    title: "Chettinad by Two Wheels: A Complete Day-Trip Guide",
    slug: "chettinad-by-two-wheels-day-trip-guide",
    category: "Travel",
    excerpt: "One day. One bike. Twelve villages. Dozens of heritage mansions. Here's how to do Chettinad the right way — on two wheels.",
    coverImage: "/Tourists-Visitors.png",
    readTime: "7 min read",
    author: "Dolphin Hub Team",
    content: `<p>Chettinad is one of India's most unique cultural regions — a cluster of 75 villages in Tamil Nadu where 19th century merchant families built palatial mansions filled with Italian marble, Burmese teak, and Belgian crystal. The best way to experience it? On a rented bike from Dolphin Hub.</p>
<h2>Morning: Karaikudi Old Town (8 AM)</h2>
<p>Start your day with the chaos and charm of Karaikudi's main bazaar. The Karaikudi Market is famous for antique shopping — old brass lamps, wooden furniture, and vintage silverware. Park your bike and walk through the lanes.</p>
<h2>Mid-Morning: Kanadukathan Mansions (9:30 AM)</h2>
<p>A 15-minute ride north takes you to Kanadukathan, a village frozen in time. The Chettiar mansions here are accessible for a small entry fee. The <strong>Chidambara Vilas</strong> and <strong>Raja's Palace</strong> are must-sees.</p>
<h2>Lunch: Chettinad Cuisine (12:30 PM)</h2>
<p>Pull over at any local "Mess" (home-style restaurant) for an authentic Chettinad meal — spicy Chettinad chicken curry, Kavuni Arisi (black rice pudding), and more. Budget ₹150–250 per person.</p>
<h2>Afternoon: Athangudi Tiles Village (2:00 PM)</h2>
<p>Athangudi is famous for its hand-made terracotta floor tiles. Watch artisans at work and pick up a few tiles as souvenirs. The ride there crosses mustard fields and coconut groves.</p>
<h2>Evening: Pillayarpatti Temple (4:30 PM)</h2>
<p>One of the most revered Ganesh temples in Tamil Nadu, this cave temple is carved into a rock face and dates back over 1,500 years. A peaceful end to an adventurous day.</p>
<p>Ready to explore? <a href="/book">Book your bike from Dolphin Hub</a> and start your Chettinad journey today.</p>`
  },
  // ─── TIPS ───
  {
    title: "How to Save Money on Your Bike Rental in Karaikudi",
    slug: "save-money-bike-rental-karaikudi",
    category: "Tips",
    excerpt: "Smart tips to get the most out of your Dolphin Hub rental — from choosing the right plan to avoiding common extra charges.",
    coverImage: "/Local-Residents.png",
    readTime: "3 min read",
    author: "Dolphin Hub Team",
    content: `<p>Renting a bike is already one of the most affordable ways to get around Karaikudi. But with a few smart choices, you can make your rental experience even more cost-effective.</p>
<h2>1. Book for Longer Durations</h2>
<p>Our daily rate offers significant savings over hourly rates. If you need a bike for 8+ hours, always book the full day — it's cheaper than 8 separate hourly charges.</p>
<h2>2. Return with a Full Tank</h2>
<p>We ask all riders to return the vehicle with a full tank. Refuelling the bike yourself before returning it is always cheaper than the shortfall charge we apply.</p>
<h2>3. Skip the Extras You Don't Need</h2>
<p>Add-ons like helmet rental and pickup/drop service are optional. If you already own a helmet, you save ₹100. If you're close to our shop, skip the pickup charge.</p>
<h2>4. No Deposit Required</h2>
<p>Unlike most rental platforms, Dolphin Hub charges zero security deposit. Your savings start before you even get on the bike.</p>
<h2>5. Plan Your Route in Advance</h2>
<p>Fuel and time are money. Know your destination before you leave so you don't ride in circles. Our team is happy to suggest the most efficient routes.</p>
<p>Questions? <a href="/contact">Chat with us on WhatsApp</a> and we'll help you plan the most value-packed rental.</p>`
  },
];

export const seedBlogs = async () => {
  const colRef = collection(db, 'blogs');
  for (const blog of blogs) {
    await addDoc(colRef, { ...blog, createdAt: serverTimestamp() });
    console.log(`✅ Seeded: ${blog.title}`);
  }
  console.log('🎉 All blogs seeded!');
};
