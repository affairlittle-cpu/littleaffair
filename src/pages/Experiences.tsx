import React from 'react';
import { motion } from 'motion/react';
import { Compass, Coffee, Map, Sparkles, Clock, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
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

export interface ExperienceCardItem {
  slug: string;
  title: string;
  category: string;
  duration: string;
  groupSize: string;
  description: string;
  icon: typeof Compass;
  image: string;
}

export const EXPERIENCES_LIST: ExperienceCardItem[] = [
  {
    slug: 'sariska-jungle-safari',
    title: 'Sariska Jungle Safari',
    category: 'Wildlife Safari',
    duration: '3.5 Hours',
    groupSize: 'Up to 6 Guests / Jeep',
    description:
      'Travel in an open-air 4x4 safari Gypsy with an expert naturalist into the expanse of Sariska Tiger Reserve to spot birds, deer, leopards, and the majestic tiger.',
    icon: Compass,
    image: '/experiences/sariska-jungle-safari-1.webp'
  },
  {
    slug: 'high-tea-by-the-boulders',
    title: 'High Tea by the Boulders',
    category: 'Scenic Sunset',
    duration: '90 Mins',
    groupSize: '2–10 Guests',
    description:
      'Soak in golden-hour Aravalli panoramas atop ancient granite boulders, accompanied by freshly brewed tea, artisanal snacks, and warm hospitality.',
    icon: Coffee,
    image: '/experiences/high-tea-by-the-boulders-1.webp'
  },
  {
    slug: 'high-tea-by-the-lake',
    title: 'High Tea by the Lake',
    category: 'Lakeside Leisure',
    duration: '60–90 Mins',
    groupSize: '2–8 Guests',
    description:
      'Unwind beside tranquil waters with steaming tea, savory treats, and serene hillside reflections in a peaceful private lakeside setting.',
    icon: Coffee,
    image: '/experiences/high-tea-by-the-lake-1.webp'
  },
  {
    slug: 'special-celebration-setup',
    title: 'Special Celebration Setup',
    category: 'Private Celebrations',
    duration: 'Custom',
    groupSize: '2–8 Guests',
    description:
      'Celebrate birthdays, anniversaries, or romantic evenings under starlit skies with lantern-lit private dining and bespoke wilderness decor.',
    icon: Sparkles,
    image: '/experiences/special-setup-1.webp'
  },
  {
    slug: 'nature-and-village-walk',
    title: 'Nature and Village Walk',
    category: 'Cultural Trail',
    duration: '60–90 Mins',
    groupSize: '2–10 Guests',
    description:
      'Walk guided rural trails around Tehla with our naturalists, discover local flora and fauna, and experience authentic Rajasthani village life.',
    icon: Map,
    image: '/experiences/nature-village-walk-1.webp'
  },
  {
    slug: 'camel-ride',
    title: 'Camel Ride',
    category: 'Countryside Trail',
    duration: '45–60 Mins',
    groupSize: '1–4 Guests',
    description:
      'Enjoy a traditional Rajasthani camel ride across quiet village paths and scenic Aravalli foothills at a relaxed, unhurried pace.',
    icon: Compass,
    image: '/experiences/camel-ride-1.webp'
  }
];

export function Experiences() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f3eddf] overflow-x-hidden font-sans pt-24 md:pt-32">
      <SEO 
        title="Experiences | Little Affair Sariska"
        description="Discover curated experiences at Little Affair Sariska: Sariska Jungle Safari, High Tea by the Boulders, High Tea by the Lake, Special Celebration Setup, Nature and Village Walk, and Camel Ride."
        path="/experiences"
        keywords="Sariska Jungle Safari, High Tea by the Boulders, High Tea by the Lake, Special Celebration Setup Sariska, Nature and Village Walk, Camel Ride Sariska"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Experiences at Little Affair Sariska",
          "itemListElement": EXPERIENCES_LIST.map((exp, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "name": exp.title,
            "url": `https://www.littleaffairsariska.com/experiences/${exp.slug}`
          }))
        }}
      />
      
      {/* Hero Header */}
      <section className="px-4 md:px-8 mb-12 md:mb-20">
        <div className="max-w-7xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-white px-6 py-2 rounded-full text-xs tracking-widest uppercase font-semibold text-accent mb-8 shadow-sm">
              <Compass className="w-4 h-4" /> Discover
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-gray-900 mb-6 leading-tight tracking-tight">
              <span className="italic text-accent">Experiences</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 md:px-8 mb-24">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20">
          <FadeIn delay={0.2} direction="up">
            <p className="text-gray-600 font-light text-xl md:text-2xl leading-relaxed mb-6">
              Focusing on relaxing and slowing down, there are various curated experiences awaiting you. With the best symphony of wildlife, tranquil lakes, and Aravalli landscapes, Little Affair is all about cherishing timeless moments in nature.
            </p>
            <p className="text-gray-600 font-light text-lg md:text-xl leading-relaxed">
              From thrilling jungle safaris to peaceful lakeside high teas, private starlit celebrations, guided village walks, and traditional camel rides, every experience is crafted around authentic hospitality.
            </p>
          </FadeIn>
        </div>

        {/* 6 Curated Experience Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERIENCES_LIST.map((exp, index) => (
            <FadeIn key={exp.slug} delay={index * 0.08} className="h-full">
              <Link to={`/experiences/${exp.slug}`} className="block h-full group">
                <article className="bg-white rounded-[2.25rem] overflow-hidden shadow-lg hover:shadow-2xl border border-black/5 h-full flex flex-col group-hover:-translate-y-2 transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden relative bg-gray-100">
                    <img
                      src={exp.image}
                      alt={`${exp.title} at Little Affair Sariska`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                    {/* Top badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="bg-white/95 backdrop-blur-md text-accent px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-widest font-semibold shadow-sm">
                        {exp.category}
                      </span>
                      <div className="bg-white/95 backdrop-blur-md p-2.5 rounded-full shadow-sm text-accent">
                        <exp.icon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Bottom image metadata */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5 bg-black/45 backdrop-blur-md px-3 py-1.5 rounded-full">
                        <Clock className="w-3.5 h-3.5" /> {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-black/45 backdrop-blur-md px-3 py-1.5 rounded-full">
                        <Users className="w-3.5 h-3.5" /> {exp.groupSize}
                      </span>
                    </div>
                  </div>

                  <div className="p-7 sm:p-8 flex flex-col flex-grow">
                    <h2 className="text-2xl font-serif text-gray-900 mb-3 group-hover:text-accent transition-colors leading-snug">
                      {exp.title}
                    </h2>
                    <p className="text-gray-600 font-light text-base leading-relaxed flex-grow mb-6">
                      {exp.description}
                    </p>
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-accent text-xs font-semibold uppercase tracking-widest group-hover:text-accent-dark transition-colors mt-auto">
                      <span>Explore Experience</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 md:px-8 text-center bg-white rounded-t-[4rem] shadow-2xl relative z-10">
        <FadeIn>
          <p className="text-2xl md:text-3xl font-serif text-gray-900 mb-10 max-w-4xl mx-auto leading-relaxed">
            From sunrise to sunset, the views never fail to amaze you. Bringing you the most exquisite experience from the little affairs of life with a taste of adventure.
          </p>
          <Link to="/book" className="inline-flex items-center gap-2 bg-accent text-white px-10 py-5 rounded-full uppercase tracking-widest text-sm font-semibold hover:bg-accent-dark transition-colors shadow-xl">
            Book Now <ArrowRight className="w-5 h-5" />
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
