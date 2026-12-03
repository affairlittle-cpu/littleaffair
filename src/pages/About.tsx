import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Leaf,
  ArrowRight,
  BedDouble,
  Waves,
  Utensils,
  Compass,
  Coffee,
  Trees,
  Sparkles,
  Gamepad2,
  MapPin,
  Heart,
  Phone,
  Calendar,
  PawPrint
} from 'lucide-react';
import { SEO } from '../components/SEO';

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

function TigerPugmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {/* Four rounded tiger toes */}
      <ellipse cx="26" cy="46" rx="10" ry="14" transform="rotate(-22 26 46)" />
      <ellipse cx="49" cy="30" rx="10" ry="15" transform="rotate(-7 49 30)" />
      <ellipse cx="74" cy="30" rx="10" ry="15" transform="rotate(8 74 30)" />
      <ellipse cx="95" cy="47" rx="10" ry="14" transform="rotate(24 95 47)" />
      {/* Broad trilobed metacarpal pad */}
      <path d="M60 52c-15 0-28 11-31 24-2 9 4 17 13 17 6 0 11-3 18-3s12 3 18 3c9 0 15-8 13-17-3-13-16-24-31-24z" />
    </svg>
  );
}

export function About() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f3eddf] overflow-x-hidden font-sans pt-24 md:pt-32">
      <SEO 
        title="About Us | Eco-Luxury Hospitality at Little Affair Sariska"
        description="Learn about Little Affair Sariska's commitment to sustainable luxury, local community empowerment, and conservation in Sariska, Rajasthan."
        path="/about"
        keywords="About Little Affair Sariska, Eco luxury Sariska, Sustainable resort Rajasthan, Sariska conservation, Sariska eco resort story"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About Little Affair Sariska",
          "url": "https://www.littleaffairsariska.com/about",
          "description": "Discover Little Affair Sariska's journey in eco-friendly hospitality, stone masonry, and wildlife conservation."
        }}
      />
      
      {/* Hero Header */}
      <section className="px-4 md:px-8 mb-10 md:mb-16">
        <div className="max-w-5xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full text-xs tracking-widest uppercase font-semibold text-accent mb-6 shadow-sm">
              <Leaf className="w-4 h-4" /> Our Story · Gaura Hospitality
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-gray-900 mb-6 leading-[1.12] tracking-tight" style={{ textWrap: 'balance' }}>
              About <span className="italic font-light text-accent">Little Affair Sariska</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
              Little Affair Sariska is a luxury wildlife resort near Sariska Tiger Reserve in Alwar, Rajasthan. A unit of Gaura Hospitality, we created this resort for travellers who want comfort, calm and a real connection with nature.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main About Section */}
      <section className="px-4 md:px-8 mb-14 md:mb-20">
        <div className="max-w-7xl mx-auto">
          <FadeIn delay={0.15} direction="up">
            <div className="bg-white rounded-[2rem] md:rounded-[3.5rem] p-5 sm:p-8 md:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[36rem] h-[36rem] bg-[#f3eddf] rounded-full filter blur-[110px] opacity-45 -translate-y-1/2 translate-x-1/3 pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Large Left-Side Aerial Showcase with Glossy Finish */}
                <div className="lg:col-span-7">
                  <div className="relative rounded-[1.5rem] md:rounded-[2.25rem] overflow-hidden aspect-[16/9] bg-gray-900 group shadow-[0_24px_55px_-14px_rgba(0,0,0,0.34)] ring-1 ring-white/50">
                    <img
                      src="/about/about-resort-aerial.webp"
                      alt="Aerial view of Little Affair Sariska stone villas, clubhouse, swimming pool, and surrounding Aravalli hills"
                      className="w-full h-full object-cover object-center brightness-[1.03] contrast-[1.07] saturate-[1.14] transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    {/* Glossy sheen & crisp glass rim */}
                    <div className="absolute -top-1/3 -left-1/4 w-2/3 h-2/3 bg-white/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/[0.03] to-black/10 pointer-events-none" />
                    <div className="absolute inset-0 rounded-[1.5rem] md:rounded-[2.25rem] ring-1 ring-inset ring-white/40 pointer-events-none" />
                  </div>
                </div>

                {/* Editorial Story Content */}
                <div className="lg:col-span-5 space-y-5 text-gray-600 font-light text-base leading-relaxed">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">
                      Sanctuary in the Aravallis
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 leading-snug">
                      Where Handcrafted Stone Stays Meet Sariska’s Quiet Wilderness
                    </h2>
                  </div>

                  <p className="text-gray-800 font-normal">
                    Little Affair began with a simple idea: a stay in Sariska should feel close to the jungle without giving up comfort. Since 2022, we have welcomed families, couples and wildlife lovers who come to Sariska for safaris and stay for the peace. Our eco-friendly approach keeps the resort in harmony with its natural surroundings.
                  </p>

                  <p>
                    Our resort in Sariska, Alwar, is about 6 KM from Sariska Tiger Reserve, 35 KM from Alwar city, and 3 hours by road from Delhi and Jaipur. It is an easy base for a weekend escape or a longer wildlife holiday.
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <Link
                      to="/stay"
                      className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold shadow-md hover:shadow-lg transition-all group whitespace-nowrap"
                    >
                      <span>Explore Villas &amp; Cottages</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/book"
                      className="inline-flex items-center justify-center gap-2 bg-[#f3eddf] hover:bg-[#e8dec7] text-gray-900 px-6 py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all whitespace-nowrap"
                    >
                      <span>Plan Your Stay</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What We Offer - Clean Minimal Grid */}
      <section className="px-4 md:px-8 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-8 sm:mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">
              Comfort &amp; Experiences
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900">
              What We Offer
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {[
              { label: 'Luxury Villas / Cottages', icon: BedDouble },
              { label: 'Outdoor Swimming Pool', icon: Waves },
              { label: 'Rajasthani and multi-cuisine meals', icon: Utensils },
              { label: 'Sariska Jungle Safari', icon: Compass },
              { label: 'High Tea at the Lake', icon: Coffee },
              { label: 'Nature Walk', icon: Trees },
              { label: 'Special Setup', icon: Sparkles },
              { label: 'Indoor and Outdoor Activities', icon: Gamepad2 }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.label} delay={idx * 0.04}>
                  <div className="bg-white/85 hover:bg-white rounded-2xl px-5 py-4 border border-black/5 shadow-sm hover:shadow-md transition-all flex items-center gap-3.5 h-full">
                    <span className="w-10 h-10 rounded-full bg-[#f3eddf] text-accent flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-gray-800 leading-snug">
                      {item.label}
                    </span>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Little Affair Sariska */}
      <section className="py-16 sm:py-20 md:py-24 bg-white px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#f3eddf] px-4 py-1.5 rounded-full text-xs tracking-[0.18em] uppercase font-semibold text-accent mb-4">
              Why Stay With Us
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-4 leading-tight" style={{ textWrap: 'balance' }}>
              Why Choose <span className="italic font-light text-accent">Little Affair Sariska</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
              Whether you are planning a safari weekend, a family holiday or a romantic escape, here is why guests choose our resort in Sariska.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                num: '01',
                title: 'Close to Sariska Tiger Reserve',
                description:
                  'Ideally situated near Tehla Gate in Alwar, giving you effortless access to morning and afternoon jungle safaris without long commutes.',
                icon: MapPin
              },
              {
                num: '02',
                title: 'Perfect for Families and Couples',
                description:
                  'Stay in spacious stone villas and cottages with private sit-outs, plunge pools, indoor-outdoor games, and intimate celebration setups.',
                icon: Heart
              },
              {
                num: '03',
                title: 'Experiences Beyond the Safari',
                description:
                  'Go beyond game drives with lakeside high tea, guided village walks, camel rides, open-air dining, and relaxing poolside hours.',
                icon: Sparkles
              },
              {
                num: '04',
                title: 'Eco-Friendly, Nature Stay',
                description:
                  'Built with local Aravalli stone to stay in harmony with native greenery, birdsong, open skies, and calm mountain landscapes.',
                icon: Leaf
              }
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <FadeIn key={card.title} delay={idx * 0.08} className="h-full">
                  <div className="bg-[#f3eddf]/60 hover:bg-[#f3eddf] rounded-[1.75rem] p-6 sm:p-7 border border-accent/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-6">
                      <span className="w-11 h-11 rounded-2xl bg-white text-accent flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-serif text-lg text-accent/50 font-medium">
                        {card.num}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif text-gray-900 mb-3 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-gray-600 font-light leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Plan Your Stay - Light Design with Tiger Footprint Trail */}
      <section className="py-12 sm:py-16 md:py-20 bg-[#f3eddf] px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[2rem] md:rounded-[3.25rem] bg-gradient-to-br from-white via-[#fcfaf5] to-[#f5efe2] text-gray-900 border border-accent/15 shadow-xl px-6 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20 text-center">
              {/* Soft light ambient glow */}
              <div className="absolute -top-24 -right-24 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#d6c29f]/25 rounded-full blur-3xl pointer-events-none" />

              {/* Tiger Footprint Trail (Left & Right) */}
              <div className="pointer-events-none select-none" aria-hidden="true">
                <TigerPugmark className="absolute -left-2 bottom-6 w-16 h-16 sm:w-20 sm:h-20 text-accent/[0.08] rotate-[28deg]" />
                <TigerPugmark className="hidden sm:block absolute left-16 bottom-24 w-14 h-14 text-accent/[0.06] rotate-[38deg]" />
                <TigerPugmark className="hidden md:block absolute left-8 top-10 w-12 h-12 text-accent/[0.05] rotate-[18deg]" />

                <TigerPugmark className="absolute right-3 top-6 w-16 h-16 sm:w-20 sm:h-20 text-accent/[0.08] -rotate-[24deg]" />
                <TigerPugmark className="hidden sm:block absolute right-20 top-24 w-14 h-14 text-accent/[0.06] -rotate-[32deg]" />
                <TigerPugmark className="hidden md:block absolute right-10 bottom-10 w-12 h-12 text-accent/[0.05] -rotate-[16deg]" />
              </div>

              <div className="relative z-10 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-[#f3eddf] px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.18em] text-accent font-semibold mb-4 border border-accent/10">
                  <PawPrint className="w-3.5 h-3.5" /> Little Affair Sariska
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-4 leading-tight" style={{ textWrap: 'balance' }}>
                  Plan Your <span className="italic font-light text-accent">Stay</span>
                </h2>
                <p className="text-base sm:text-lg text-gray-600 font-light leading-relaxed mb-8 sm:mb-10 max-w-2xl mx-auto">
                  Whether you want a family holiday, a romantic getaway or a safari weekend, we are happy to help you plan it.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
                  <Link
                    to="/book"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full text-xs sm:text-sm uppercase tracking-wider font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 group whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Book Your Stay</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>

                  <a
                    href="tel:+917877083719"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#f3eddf] text-gray-900 border border-accent/25 px-8 py-4 rounded-full text-xs sm:text-sm uppercase tracking-wider font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}

