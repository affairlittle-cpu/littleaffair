import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Bed, ArrowRight, MapPin, Calendar, Phone, X, ChevronLeft, ChevronRight, ZoomIn, Star, ShieldCheck, CloudSun, CloudRain, Snowflake, ChevronDown, HelpCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { SEO } from '../components/SEO';
import { ROOM_CATEGORIES } from './Stay';
import { EXPERIENCES_LIST } from './Experiences';

function FadeIn({ children, delay = 0, className, direction = "up" }: { children: React.ReactNode; delay?: number; className?: string; direction?: "up" | "left" | "right"; key?: any }) {
  const yOffset = direction === "up" ? 40 : 0;
  const xOffset = direction === "left" ? 40 : direction === "right" ? -40 : 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const homeGalleryItems = [
  {
    src: '/gallery/home-pool.webp',
    title: 'Twilight Pool & Stone Lodge',
    spanClass: 'col-span-2 aspect-[16/10] md:aspect-auto md:col-span-2 md:row-span-2'
  },
  {
    src: '/gallery/home-dining.webp',
    title: 'Rooftop Lounge & Dining',
    spanClass: 'col-span-1 aspect-[4/5] md:aspect-auto md:col-span-1 md:row-span-1'
  },
  {
    src: '/home_carousel/IMG_7766.webp',
    title: 'Under-the-Stars Cinema & Dinner',
    spanClass: 'col-span-1 aspect-[4/5] md:aspect-auto md:col-span-1 md:row-span-2'
  },
  {
    src: '/home_carousel/IMG_7774.webp',
    title: 'Morning Tea & Warm Hospitality',
    spanClass: 'col-span-1 aspect-[4/5] md:aspect-auto md:col-span-1 md:row-span-1'
  },
  {
    src: '/home_carousel/IMG_7759.webp',
    title: 'Quiet Poolside Leisure',
    spanClass: 'col-span-1 aspect-[4/5] md:aspect-auto md:col-span-1 md:row-span-1'
  },
  {
    src: '/gallery/home-room.webp',
    title: 'Stone Villa Mountain-View Suite',
    spanClass: 'col-span-2 aspect-[16/10] md:aspect-auto md:col-span-2 md:row-span-1'
  },
  {
    src: '/home_carousel/IMG_7807.webp',
    title: 'Sariska Jungle Gypsy Safari',
    spanClass: 'col-span-2 aspect-[16/10] sm:col-span-1 sm:aspect-[4/5] md:aspect-auto md:col-span-1 md:row-span-1'
  }
];

const GOOGLE_BUSINESS_PROFILE_URL =
  'https://www.google.com/maps/search/?api=1&query=Little+Affair+Sariska+Village+Ghewar+Tehla+Rajasthan';

const googleReviews = [
  {
    name: 'Swati Chabba',
    date: 'Recent Google Review',
    rating: 5,
    avatar: 'SC',
    avatarBg: 'bg-emerald-700 text-white',
    text: 'Our stay at Little Affair, Sariska was such a beautiful experience—peaceful, refreshing, and wonderfully close to nature. The stone villas blend beautifully with the natural surroundings, while the ambience is warm, serene, and incredibly inviting. Made even better with delicious food and thoughtful hospitality.',
    tripType: 'Holiday · Nature Escape',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Luxury · Great view · Quiet'
  },
  {
    name: 'Manavjeet Singh',
    date: 'Verified Google Review',
    rating: 5,
    avatar: 'MS',
    avatarBg: 'bg-slate-700 text-white',
    text: 'We had the best weekend stay at this property! Close to Delhi and Jaipur, so super easy to reach. The location, hospitality, and overall vibe made it the perfect getaway. Everything was clean, peaceful, and the staff was super welcoming.',
    tripType: 'Family Getaway',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Luxury · Great view · Child-friendly'
  },
  {
    name: 'Navneet Kaushal',
    date: 'Verified Google Review',
    rating: 5,
    avatar: 'NK',
    avatarBg: 'bg-amber-800 text-white',
    text: 'Awesome experience overall. The entire staff was courteous, attentive, and quick to respond throughout our stay, which really made a difference. Special thanks to the team for going out of their way to accommodate our requests seamlessly with a personal touch.',
    tripType: 'Holiday · Family',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Attentive Staff · Quiet · Great view'
  },
  {
    name: 'Diya Marwah',
    date: 'Verified Google Review',
    rating: 5,
    avatar: 'DM',
    avatarBg: 'bg-purple-700 text-white',
    text: 'Had a great stay at Little Affair Resort, Sariska with my family. We were a group of 17 people and the overall experience was wonderful. The rooms and entire environment of the resort were very well maintained and the staff was super friendly.',
    tripType: 'Holiday · Group Family',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Great view · Quiet · Child-friendly'
  },
  {
    name: 'Virien',
    date: 'Verified Google Review',
    rating: 5,
    avatar: 'V',
    avatarBg: 'bg-teal-700 text-white',
    text: 'Our stay at Little Affair was one of the most memorable trips for us, especially taking our senior dog on his first journey. The stone rooms are spacious, airy, and thoughtfully designed, and the staff was wonderfully helpful and polite.',
    tripType: 'Holiday · Couple',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Luxury · Romantic · Quiet'
  },
  {
    name: 'Karn Pratap Khuteta',
    date: 'Verified Google Review',
    rating: 5,
    avatar: 'KP',
    avatarBg: 'bg-stone-700 text-white',
    text: 'Located in Sariska very close to Delhi and Jaipur, it is genuinely one of the best boutique stays we have visited in India. The swimming pool was fabulous, cleanliness was top notch, and the owner Mr. Nimit’s warmth made our stay unforgettable.',
    tripType: 'Holiday · Friends',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Luxury · Pool · Warm Hospitality'
  }
];

const homeFaqs = [
  {
    question: 'Where is Little Affair Sariska located?',
    answer:
      'Little Affair Sariska is a luxury resort in Sariska, Alwar, Rajasthan, close to Sariska Tiger Reserve. It is about 2 km from Tehla Gate (Zone 4) and 65 km from Alwar city, making it a convenient base for safaris and nature stays.'
  },
  {
    question: 'Is there a resort in Sariska with a swimming pool?',
    answer:
      'Yes. Little Affair Sariska has an outdoor swimming pool where guests can relax after a safari or a day of village walks. We also provide private swimming pools in select villas and cottages.'
  },
  {
    question: 'Is Little Affair a good resort in Sariska for families?',
    answer:
      'Yes. Families stay in spacious stone villas with garden sit-outs, enjoy kid-friendly activities like nature walks and camel rides, and dine on fresh Rajasthani and multi-cuisine meals. We also offer family facilities including indoor and outdoor games and a kids’ play area.'
  },
  {
    question: 'Is it a good resort in Sariska for couples?',
    answer:
      'Yes. Couples can enjoy private villas with a swimming pool, high tea by the lake or boulders, and candlelight dinner or special celebration setups. It works well for anniversaries, honeymoons, and quiet weekend getaways near Sariska Tiger Reserve.'
  },
  {
    question: 'What types of rooms do you provide?',
    answer:
      'We provide 2 types of rooms: stone villas (6 rooms) and stone cottages (4 rooms). These accommodations offer AC, a private sit-out, garden view, private pool options, open shower, and all modern amenities. Please check the Stay section for photos and full details.'
  },
  {
    question: 'What activities can I do at the resort?',
    answer:
      'Guests can book a Sariska jungle safari, high tea by the boulders or lake, nature and village walks, camel rides, and special celebration setups. Our team can arrange safari bookings and guide you on the best timings.'
  },
  {
    question: 'What are the check-in and check-out times?',
    answer:
      'Check-in time is 2:00 PM and check-out time is 11:00 AM. Early check-in or late check-out is subject to availability, so please confirm with our team at the time of booking.'
  },
  {
    question: 'How can I reach Little Affair Sariska from Delhi or Jaipur?',
    answer:
      'The resort is about 230 km from Delhi and 115 km from Jaipur by road. Alwar is the nearest major railway station, located about 65 km away.'
  }
];

export function Home() {
  const containerRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reviewPage, setReviewPage] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const reviewsPerPage = 3;
  const totalReviewPages = Math.ceil(googleReviews.length / reviewsPerPage);
  const visibleReviews = googleReviews.slice(
    reviewPage * reviewsPerPage,
    reviewPage * reviewsPerPage + reviewsPerPage
  );
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="flex flex-col min-h-screen bg-[#f3eddf] overflow-x-hidden font-sans" ref={containerRef}>
      <SEO 
        title="Little Affair Sariska | Luxury Resort in Sariska Tiger Reserve"
        description="Looking for the best resort in Sariska, Alwar? Stay at Little Affair Sariska, a luxury resort near Sariska Tiger Reserve with a swimming pool."
        path="/"
        keywords="Little Affair Sariska, Resort in Sariska, Sariska National Park resort, Eco resort Rajasthan, Sariska Tiger Reserve stay, Luxury villas Sariska"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Resort",
            "name": "Little Affair Sariska",
            "url": "https://www.littleaffairsariska.com/",
            "image": "https://www.littleaffairsariska.com/hero-desktop.webp",
            "description": "Family-run eco-luxury resort near Sariska Tiger Reserve in Tehla, Alwar, Rajasthan with handcrafted stone villas, outdoor swimming pool, safaris, and Rajasthani dining.",
            "telephone": "+91-7877083719",
            "priceRange": "$$$",
            "hasMap": GOOGLE_BUSINESS_PROFILE_URL,
            "sameAs": [
              "https://www.instagram.com/littleaffairsariska/",
              GOOGLE_BUSINESS_PROFILE_URL
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Village Ghewar, Tehla",
              "addressLocality": "Rajgarh, Alwar",
              "addressRegion": "Rajasthan",
              "postalCode": "301410",
              "addressCountry": "IN"
            },
            "review": googleReviews.map((rev) => ({
              "@type": "Review",
              "author": {
                "@type": "Person",
                "name": rev.name
              },
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": String(rev.rating),
                "bestRating": "5"
              },
              "reviewBody": rev.text
            }))
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": homeFaqs.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          }
        ]}
      />
      
      {/* Hero Section */}
      <section className="relative min-h-[88dvh] sm:min-h-[92dvh] md:min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#f3eddf] p-2 md:p-4">
        <motion.div 
          style={{ y, opacity }}
          className="absolute inset-0 z-0 m-2 md:m-4 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl"
        >
          <picture className="w-full h-full block">
            <source media="(max-width: 767px)" srcSet="/hero-mobile.webp" type="image/webp" />
            <source media="(min-width: 768px)" srcSet="/hero-desktop.webp" type="image/webp" />
            <img
              src="/recreation/AM1_2229.webp"
              alt="Little Affair Sariska Luxury Resort in Sariska Tiger Reserve"
              width={1280}
              height={854}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/30" />
        </motion.div>
        
        <div className="relative z-20 text-center text-white px-4 flex flex-col items-center max-w-5xl mx-auto pt-20">
          <h1
            className="font-serif font-medium mb-4 tracking-tight drop-shadow-xl max-w-5xl"
            style={{ textWrap: 'balance' }}
          >
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
              Little Affair Sariska
            </span>
            <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl font-normal leading-snug mt-2 text-white/95">
              Luxury Resort in Sariska Tiger Reserve
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl font-light mb-10 drop-shadow-md text-white/85">
            A Unit of Gaura Hospitality
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2 w-full sm:w-auto">
            <Link
              to="/book"
              className="w-full sm:w-auto bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full font-semibold tracking-wide border border-white/20 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2.5 group text-sm md:text-base"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book Your Stay</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
            </Link>
            <a
              href="tel:+917877083719"
              className="w-full sm:w-auto bg-white hover:bg-[#f3eddf] text-gray-900 px-8 py-4 rounded-full font-semibold tracking-wide border border-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2.5 text-sm md:text-base"
            >
              <Phone className="w-4 h-4 text-accent fill-current shrink-0" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Intro Section - Material You Card */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="bg-white rounded-[2.5rem] md:rounded-[4rem] p-10 md:p-20 shadow-xl flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#f3eddf] rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#f3eddf] rounded-full filter blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>
              
              <img 
                src="https://i.postimg.cc/Dw83L9Cz/final-1-150x150.jpg" 
                alt="Logo" 
                className="h-24 md:h-32 w-auto object-contain mb-12 relative z-10"
              />
              
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-10 leading-tight max-w-4xl relative z-10">
                A <span className="text-accent italic">Luxury Stay</span> Where Wildlife Meets Tranquillity in Sariska
              </h2>
              
              <div className="space-y-6 text-gray-600 font-light text-lg md:text-xl leading-relaxed max-w-3xl relative z-10">
                <p>
                  Little Affair Sariska is a luxury wildlife resort near Sariska Tiger Reserve in Alwar, Rajasthan, known for its stone villas, outdoor pool and nature-led stays. Surrounded by nature, our eco-friendly jungle resort in Sariska lets you live close to wildlife and create memories that last long after your trip.
                </p>
                <p>
                  Our resort is built around a deep connection with nature, with adventure and recreational activities for every guest. From luxury stone villas to delicious Rajasthani meals, Little Affair blends comfort, fun and adventure, making it a popular choice for families, couples and wildlife lovers.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Accommodations Section */}
      <section className="py-12 md:py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <div className="bg-white/80 backdrop-blur-md px-5 py-2 rounded-full text-xs tracking-widest uppercase font-semibold text-accent mb-5 inline-flex items-center gap-2 shadow-sm">
              <Bed className="w-4 h-4" /> Accommodations
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">
              Luxury <span className="text-accent italic">Villas &amp; Cottages</span> in Sariska
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg max-w-2xl mx-auto">
              Choose from our handcrafted stone villas and cottages designed for privacy, comfort, and peaceful wilderness views.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ROOM_CATEGORIES.map((room, idx) => (
              <FadeIn key={room.slug} delay={idx * 0.1} className="h-full">
                <Link
                  to={`/stay/${room.slug}`}
                  className="group bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                    <img
                      src={room.coverImage}
                      alt={`${room.title} at Little Affair Sariska`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-accent w-10 h-10 rounded-full flex items-center justify-center shadow-md group-hover:bg-accent group-hover:text-white transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-2 group-hover:text-accent transition-colors">
                        {room.title}
                      </h3>
                      <p className="text-gray-600 font-light text-base sm:text-lg">
                        {room.subtitle}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs uppercase tracking-widest font-semibold text-accent">
                      <span>Explore Room</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/stay"
              className="inline-flex items-center gap-2 bg-white text-gray-900 hover:text-accent px-8 py-4 rounded-full text-sm uppercase tracking-widest font-semibold shadow-sm hover:shadow-md transition-all"
            >
              View All Accommodations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Experience and Adventure in Sariska - Clean Image & Editorial Text Showcase */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-sm">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3">
              Curated Trails &amp; Moments
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4" style={{ textWrap: 'balance' }}>
              <span className="italic text-accent">Experience and Adventure</span> in Sariska
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mb-5" />
            <p className="text-gray-600 font-light text-base md:text-lg max-w-2xl mx-auto">
              Immerse yourself in Sariska&apos;s wilderness with open-air jungle safaris, scenic high teas, starlit celebrations, village trails, and traditional camel rides.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {EXPERIENCES_LIST.map((exp, idx) => (
              <FadeIn key={exp.slug} delay={idx * 0.08}>
                <Link to={`/experiences/${exp.slug}`} className="group block">
                  <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-gray-100 shadow-md group-hover:shadow-xl transition-shadow duration-500">
                    <img
                      src={exp.image}
                      alt={`${exp.title} at Little Affair Sariska`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-5 px-1">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-accent font-semibold mb-1.5">
                      {exp.category}
                    </p>
                    <h3 className="text-2xl font-serif text-gray-900 group-hover:text-accent transition-colors mb-2 leading-snug">
                      {exp.title}
                    </h3>
                    <p className="text-gray-600 font-light text-sm md:text-base leading-relaxed line-clamp-2 mb-3">
                      {exp.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-gray-900 group-hover:text-accent transition-colors">
                      Discover <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              to="/experiences"
              className="inline-flex items-center gap-2 bg-[#f3eddf] hover:bg-accent text-gray-900 hover:text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest font-semibold shadow-sm hover:shadow-md transition-all duration-300"
            >
              Explore All Experiences <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Curated Editorial Gallery */}
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3">
              Moments at Little Affair
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
              Life in the <span className="italic text-accent">Wilderness</span>
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mb-5" />
            <p className="text-gray-600 font-light text-base md:text-lg max-w-2xl mx-auto">
              Captured frames from our handcrafted stone villas, twilight swims, starlit open-air cinema, and Sariska trails.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 md:auto-rows-[220px] lg:auto-rows-[245px] gap-4 md:gap-5">
            {homeGalleryItems.map((item, idx) => (
              <FadeIn key={item.src} delay={idx * 0.06} className={item.spanClass}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative w-full h-full rounded-[1.75rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 block text-left cursor-pointer bg-gray-200"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                    <ZoomIn className="w-4 h-4 text-accent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="font-serif text-lg md:text-xl text-white font-medium drop-shadow">
                      {item.title}
                    </p>
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-white text-gray-900 hover:bg-accent hover:text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest font-semibold shadow-sm hover:shadow-md transition-all duration-300"
            >
              Explore Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              aria-label="Close gallery preview"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10 cursor-pointer"
            >
              <X className="w-8 h-8" />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + homeGalleryItems.length) % homeGalleryItems.length);
              }}
              className="absolute left-4 sm:left-8 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 cursor-pointer"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % homeGalleryItems.length);
              }}
              className="absolute right-4 sm:right-8 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 cursor-pointer"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
            <div className="max-w-5xl flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <img
                src={homeGalleryItems[lightboxIndex].src}
                alt={homeGalleryItems[lightboxIndex].title}
                className="max-h-[80vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
              />
              <p className="mt-4 font-serif text-xl sm:text-2xl text-white text-center">
                {homeGalleryItems[lightboxIndex].title}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/60">
                {lightboxIndex + 1} / {homeGalleryItems.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Google E-E-A-T Reviews & Google Business Profile Support */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-sm">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#f3eddf] px-5 py-2 rounded-full text-xs tracking-widest uppercase font-semibold text-accent mb-5">
              <ShieldCheck className="w-4 h-4" /> Verified Google Guest Experiences
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4" style={{ textWrap: 'balance' }}>
              Trusted by Guests on <span className="italic text-accent">Google</span>
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg max-w-2xl mx-auto">
              First-hand stay stories from families, couples, and wildlife travelers visiting Little Affair Sariska near Tehla Gate.
            </p>
          </FadeIn>

          {/* Streamlined Google Business Profile Trust Bar */}
          <FadeIn className="mb-10">
            <div className="bg-[#fbf9f5] rounded-[2rem] px-6 py-6 sm:px-8 border border-black/5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-black/5 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                  </svg>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h3 className="font-serif text-xl sm:text-2xl text-gray-900 font-medium">
                      Little Affair Sariska
                    </h3>
                    <div className="inline-flex items-center gap-1.5 bg-white border border-amber-200/80 px-3 py-1 rounded-full shadow-xs">
                      <span className="text-xs font-bold text-gray-900 tabular-nums">5.0</span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 font-light flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                      Village Ghewar, Tehla, Rajgarh, Alwar, Rajasthan 301410
                    </span>
                    <span aria-hidden="true">·</span>
                    <a href="tel:+917877083719" className="hover:text-accent font-medium transition-colors">
                      +91 78770 83719
                    </a>
                  </p>
                </div>
              </div>

              <a
                href={GOOGLE_BUSINESS_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-dark text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all shrink-0"
              >
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                <span>Review Us on Google</span>
              </a>
            </div>
          </FadeIn>

          {/* Best Google Reviews Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleReviews.map((review) => (
              <div
                key={review.name}
                className="bg-[#fbf9f5] rounded-[2rem] p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-black/5 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-full font-sans font-semibold flex items-center justify-center text-sm shrink-0 shadow-xs ${review.avatarBg}`}
                      >
                        {review.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-base leading-snug">
                          {review.name}
                        </h4>
                        <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1.5">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {review.date}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-white px-2.5 py-1 rounded-full text-xs font-semibold text-gray-800 border border-black/5 shrink-0 tabular-nums shadow-2xs">
                      {review.rating}.0 <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    </span>
                  </div>

                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-gray-700 font-light text-sm sm:text-[15px] leading-relaxed mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-black/5 space-y-2.5 text-xs text-gray-600">
                  <div className="flex items-center justify-between gap-2 text-gray-700">
                    <span className="font-semibold">{review.tripType}</span>
                    <span className="tabular-nums text-[11px] font-medium text-accent">{review.ratings}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {review.highlights.split(' · ').map((tag) => (
                      <span
                        key={tag}
                        className="bg-white text-gray-700 border border-black/5 px-2.5 py-1 rounded-full text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Review Controls (Prev / Dots / Next) */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => setReviewPage((prev) => (prev - 1 + totalReviewPages) % totalReviewPages)}
              className="w-10 h-10 rounded-full bg-[#f3eddf] hover:bg-accent text-gray-800 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalReviewPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show review page ${idx + 1}`}
                  onClick={() => setReviewPage(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    reviewPage === idx ? 'w-8 bg-accent' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => setReviewPage((prev) => (prev + 1) % totalReviewPages)}
              className="w-10 h-10 rounded-full bg-[#f3eddf] hover:bg-accent text-gray-800 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Short & Sweet Weather Section */}
      <section className="pt-12 md:pt-16 pb-6 md:pb-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] p-8 sm:p-10 md:p-14 shadow-lg border border-black/5 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#f3eddf] rounded-full blur-3xl opacity-70 pointer-events-none" />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 bg-[#f3eddf] px-4 py-2 rounded-full text-xs tracking-widest uppercase font-semibold text-accent">
                    <CloudSun className="w-4 h-4" /> Sariska Weather
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 leading-tight" style={{ textWrap: 'balance' }}>
                    Plan Around <span className="italic text-accent">Sariska&apos;s Seasons</span>
                  </h2>
                  <p className="text-gray-600 font-light text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                    Surrounded by Aravalli hills and lakes in Tehla, every season brings a distinct wilderness mood—from cozy winter bonfires to lush monsoon trails and sunny poolside days.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/weather"
                      className="inline-flex items-center gap-2.5 bg-accent hover:bg-accent-dark text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all group"
                    >
                      <span>View Weather Details</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
                  {[
                    {
                      season: 'Winters (Oct – Feb)',
                      temp: '10°C – 26°C',
                      note: 'Crisp jungle safaris, bonfires & sunny afternoons',
                      icon: Snowflake,
                      iconWrap: 'bg-sky-50 text-sky-600'
                    },
                    {
                      season: 'Summers (Mar – Jun)',
                      temp: '28°C – 45°C',
                      note: 'Peak wildlife sightings & refreshing pool dips',
                      icon: Sun,
                      iconWrap: 'bg-amber-50 text-amber-600'
                    },
                    {
                      season: 'Monsoon (Jul – Sep)',
                      temp: '25°C – 35°C',
                      note: 'Lush green Aravalli hills & tranquil lake views',
                      icon: CloudRain,
                      iconWrap: 'bg-emerald-50 text-emerald-600'
                    }
                  ].map((item) => (
                    <Link
                      key={item.season}
                      to="/weather"
                      className="group flex items-center gap-4 bg-[#fbf9f5] hover:bg-[#f3eddf]/80 p-4 sm:p-5 rounded-2xl border border-black/5 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs hover:shadow-md"
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconWrap}`}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-grow">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-serif text-lg text-gray-900 font-medium group-hover:text-accent transition-colors">
                            {item.season}
                          </h3>
                          <span className="text-xs font-semibold text-accent bg-white px-2.5 py-0.5 rounded-full border border-black/5 tabular-nums">
                            {item.temp}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600 font-light mt-1">
                          {item.note}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full text-xs tracking-widest uppercase font-semibold text-accent mb-5 shadow-xs">
              <HelpCircle className="w-4 h-4" /> Frequently Asked Questions
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4" style={{ textWrap: 'balance' }}>
              Everything You Need to <span className="italic text-accent">Know</span>
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg max-w-2xl mx-auto">
              Answers about our location near Tehla Gate, stone villas, private pools, experiences, and check-in timings.
            </p>
          </FadeIn>

          <div className="space-y-3.5">
            {homeFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <FadeIn key={faq.question} delay={idx * 0.04}>
                  <div className="bg-white rounded-2xl md:rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-all overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                      className="w-full text-left px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-serif text-lg sm:text-xl text-gray-900 font-medium leading-snug">
                        {faq.question}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? 'bg-accent text-white rotate-180' : 'bg-[#f3eddf] text-gray-700'
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 sm:px-7 sm:pb-6 pt-1 text-gray-600 font-light text-sm sm:text-base leading-relaxed border-t border-gray-100">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Booking & Call CTA */}
      <section className="py-10 sm:py-14 md:py-20 px-3 sm:px-6 md:px-8 mb-4 sm:mb-6">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] md:rounded-[4rem] bg-accent text-white shadow-2xl">
          <div className="absolute inset-0 opacity-20 bg-[url('/gallery/home-pool.webp')] bg-cover bg-center mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/25 via-transparent to-black/35 pointer-events-none" />

          <div className="relative z-10 px-5 py-8 sm:px-10 sm:py-14 lg:px-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <FadeIn>
                <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/15 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-widest uppercase font-semibold mb-4 sm:mb-6 border border-white/15 whitespace-nowrap">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>Direct Reservations · Sariska</span>
                </div>
                <h2 className="text-[1.7rem] leading-[1.2] sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-3.5 sm:mb-5" style={{ textWrap: 'balance' }}>
                  Plan Your Luxury <span className="italic font-light text-[#f3eddf]">Sariska Escape</span> Today
                </h2>
                <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed mb-5 sm:mb-8 text-white/90 max-w-xl mx-auto lg:mx-0">
                  Speak directly with our team for best villa rates, instant availability, and tailored Sariska jungle safari bookings.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 sm:gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-white/95">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f3eddf] shrink-0" />
                    Best Direct Tariff
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f3eddf] shrink-0" />
                    Safari Assistance
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f3eddf] shrink-0" />
                    6 Villas &amp; 4 Cottages
                  </span>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-5 w-full">
              <FadeIn delay={0.15}>
                <div className="bg-white/12 backdrop-blur-md border border-white/20 rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8 shadow-xl text-center">
                  <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#f3eddf] font-semibold mb-1.5 sm:mb-2">
                    Quick Assistance &amp; Booking
                  </p>
                  <p className="font-serif text-xl sm:text-2xl md:text-3xl text-white mb-5 sm:mb-6">
                    Ready to Book Your Stay?
                  </p>

                  <div className="space-y-3 sm:space-y-3.5">
                    <a
                      href="tel:+917877083719"
                      className="w-full inline-flex items-center justify-center gap-2 sm:gap-2.5 bg-white text-accent hover:bg-[#f3eddf] px-4 sm:px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm uppercase tracking-[0.06em] sm:tracking-wider font-bold shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
                      <span>Call Now · +91 78770 83719</span>
                    </a>

                    <Link
                      to="/book"
                      className="w-full inline-flex items-center justify-center gap-2 sm:gap-2.5 bg-gray-900 hover:bg-black text-white border border-white/20 px-4 sm:px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm uppercase tracking-[0.06em] sm:tracking-wider font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 group whitespace-nowrap"
                    >
                      <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>Book Your Stay Online</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

