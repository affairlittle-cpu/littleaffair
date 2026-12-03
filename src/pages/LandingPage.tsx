import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Star,
  Phone,
  PawPrint,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ZoomIn,
  Compass,
  Coffee,
  Palmtree,
  Map,
  Loader2,
  Images
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { formatBookingSubject } from '../lib/utils';
import { ROOM_CATEGORIES } from './Stay';

function FadeIn({
  children,
  delay = 0,
  className,
  direction = 'up',
  onClick
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  key?: any;
  onClick?: () => void;
}) {
  const yOffset = direction === 'up' ? 32 : 0;
  const xOffset = direction === 'left' ? 32 : direction === 'right' ? -32 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

const recreationItems = [
  {
    title: 'Swimming Pool',
    coverImage: '/recreation/AM1_2229.webp',
    images: [
      '/recreation/AM1_2229.webp',
      '/landing/recreation/pool/1.webp',
      '/landing/recreation/pool/2.webp',
      '/landing/recreation/pool/4.webp'
    ]
  },
  {
    title: 'Library and Lounge',
    coverImage: '/landing/recreation/library-lounge/3.webp',
    images: [
      '/landing/recreation/library-lounge/3.webp',
      '/landing/recreation/library-lounge/1.webp',
      '/landing/recreation/library-lounge/4.webp',
      '/recreation/AM1_2332-HDR.webp'
    ]
  },
  {
    title: 'Snooker Lounge',
    coverImage: '/landing/recreation/snooker/1.webp',
    images: [
      '/landing/recreation/snooker/1.webp',
      '/landing/recreation/snooker/2.webp',
      '/recreation/AM1_2312-HDR.webp',
      '/recreation/AM1_2326-HDR.webp'
    ]
  },
  {
    title: 'Gym',
    coverImage: '/landing/recreation/gym/3.webp',
    images: [
      '/landing/recreation/gym/3.webp',
      '/landing/recreation/gym/1.webp',
      '/landing/recreation/gym/2.webp',
      '/landing/recreation/gym/3.webp'
    ]
  },
  {
    title: 'Kids Play Area',
    coverImage: '/landing/recreation/kids/1.webp',
    images: [
      '/landing/recreation/kids/1.webp',
      '/landing/recreation/kids/2.webp',
      '/landing/recreation/kids/3.webp',
      '/recreation/AM1_2302-HDR.webp'
    ]
  },
  {
    title: 'Bonfire',
    coverImage: '/experiences/bush-farm-dinner-1.webp',
    images: [
      '/experiences/bush-farm-dinner-1.webp',
      '/gallery/IMG_7767.webp',
      '/experiences/bush-farm-dinner-2.webp',
      '/experiences/bush-farm-dinner-3.webp'
    ]
  }
];

const galleryItems = [
  {
    title: 'Refreshing Swimming Pool',
    category: 'Swimming Pool',
    subtitle: 'Dive into serenity in our crystal-blue swimming pool framed by heritage stone arches and Aravalli hills.',
    image: '/recreation/AM1_2229.webp'
  },
  {
    title: 'Sariska Jungle Safari',
    category: 'Gypsy Safari',
    subtitle: 'Guests embarking on an exhilarating open 4x4 Gypsy safari tracking wildlife across Sariska.',
    image: '/gallery/IMG_7807.webp'
  },
  {
    title: 'Lakeside High Tea',
    category: 'High Tea Experience',
    subtitle: 'Guests enjoying fresh tea, savoury delicacies, and personal hospitality beside peaceful waters.',
    image: '/gallery/IMG_7762.webp'
  },
  {
    title: 'Romantic Starlit Night Dinner Setup',
    category: 'Night Dinner Setup',
    subtitle: 'Enchanting candlelit private dinner setup in the wilderness illuminated by lanterns and fairy lights.',
    image: '/gallery/IMG_7771.webp'
  },
  {
    title: 'Luxury Stone Villa Room & Morning Tea',
    category: 'Room Ambiance',
    subtitle: 'Relaxing inside handcrafted stone villas with morning tea, quiet comfort, and plush bedding.',
    image: '/gallery/IMG_7775.webp'
  },
  {
    title: 'Special Sunset Setup on the Rocks',
    category: 'Boulders Experience',
    subtitle: 'Guests soaking in golden sunset vistas from private floor cushions atop ancient granite rocks.',
    image: '/gallery/IMG_7765.webp'
  },
  {
    title: 'Safari Trail High Tea by the Gypsy',
    category: 'Safari & High Tea',
    subtitle: 'Guests enjoying high tea picnic treats right beside the 4x4 Gypsy along scenic mountain trails.',
    image: '/gallery/IMG_7806.webp'
  },
  {
    title: 'Quiet Poolside Reading & Leisure',
    category: 'Poolside Leisure',
    subtitle: 'Serene moments dipped in calmness beside private waters surrounded by birdsong and greenery.',
    image: '/gallery/IMG_7759.webp'
  },
  {
    title: 'Under-the-Stars Cinema & Dinner Setup',
    category: 'Night Dining & Cinema',
    subtitle: 'Open-air movie screening under starlit skies paired with ambient dinner table arrangements.',
    image: '/gallery/IMG_7769.webp'
  },
  {
    title: 'Handcrafted Stone Villa Master Bedroom',
    category: 'Villa Accommodations',
    subtitle: 'Spacious boutique stone interiors, rustic wooden beams, and panoramic mountain window bay.',
    image: '/stay/indoor/AM1_2243-HDR.webp'
  }
];

const experiencesList = [
  {
    title: 'Sariska Jungle Safari',
    slug: 'sariska-jungle-safari',
    image: '/gallery/IMG_7807.webp',
    icon: Compass,
    description:
      'Travel in the back of a covered, open-air safari truck/jeep, with an expert guide and venture into the expanse of Sariska to get an up-close view of a variety of birds, mammals and of course the majestic Tiger!'
  },
  {
    title: 'Leopard Trail',
    slug: 'leopard-trail',
    image: '/experiences/leopard_trail/IMG_7804.webp',
    icon: Compass,
    description:
      'Take a journey into the nearby buffer forests of Sariska Tiger Reserve where wilderness meets rustic charm, complete with a local safari expert and a leisurely high tea.'
  },
  {
    title: 'High Tea by the Boulders',
    slug: 'high-tea-by-the-boulders',
    image: '/gallery/IMG_7765.webp',
    icon: Coffee,
    description:
      'Soak in the breathtaking views on the boulders accompanied by delicious food and a leisurely setting just for you.'
  },
  {
    title: 'Bush/Farm Dinner',
    slug: 'bush-farm-dinner',
    image: '/gallery/IMG_7767.webp',
    icon: Palmtree,
    description:
      'The perfect way to end your day with a rustic touch to it is a hearty and memorable dining experience in the Jungle/Farm, surrounded by the beauty and wilderness of Tehla.'
  },
  {
    title: 'Special Setup',
    slug: 'special-setup',
    image: '/gallery/IMG_7771.webp',
    icon: Compass,
    description:
      'At our wilderness lodge, we take immense pleasure in crafting tailor-made and unforgettable experiences for our guests to celebrate their special occasion.'
  },
  {
    title: 'Nature/Village Walk',
    slug: 'nature-village-walk',
    image: '/experiences/nature-village-walk-1.webp',
    icon: Map,
    description:
      'Explore the wilderness with our team and peek into the unseen wildlife and adventures of the forest. Mingle with the locals, get to know in-depth about the local flora and fauna!'
  }
];

const googleReviews = [
  {
    name: 'Swati Chabba',
    date: 'a month ago on Google',
    score: '5/5',
    avatar: 'SC',
    avatarBg: 'bg-emerald-700 text-white',
    text: 'Our stay at Little Affair, Sariska was such a beautiful experience—peaceful, refreshing, and wonderfully close to nature. Tucked away in the hills and surrounded by lush greenery, this hidden gem feels like a world away from the usual hustle and bustle. The stone villas blend beautifully with the natural surroundings, while the ambience is warm, serene, and incredibly inviting. Every corner has its own charm, making it the perfect place to slow down, breathe, and reconnect with nature. And the experience is made even better with delicious food, beautiful surroundings, and thoughtful hospitality.',
    tripType: 'Holiday · Nature Escape',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Luxury · Great view · Quiet'
  },
  {
    name: 'Manavjeet Singh',
    date: '2 months ago on Google',
    score: '5/5',
    avatar: 'M',
    avatarBg: 'bg-slate-600 text-white',
    text: 'We had the best weekend stay at this property! The best part - it’s close to Delhi and Jaipur, so super easy to reach. The location, hospitality, and overall vibe made it the perfect getaway. Everything was clean, peaceful, and the staff was super welcoming. If you’re looking for the best place for a fun weekend getaway in Rajasthan, this is it. Highly recommend!',
    tripType: 'Family',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Luxury · Great view · Quiet · Child-friendly · Great value'
  },
  {
    name: 'Navneet Kaushal',
    date: '6 months ago on Google',
    score: '5/5',
    avatar: 'NK',
    avatarBg: 'bg-amber-800 text-white',
    text: 'Awesome experience overall. The entire staff was courteous, attentive, and quick to respond throughout our stay, which really made a difference. A special thanks to Devendra for going out of his way to accommodate our last minute requests so seamlessly. His effort added a very personal touch to the experience.',
    tripType: 'Holiday · Family',
    ratings: 'Rooms 5.0 · Service 5.0 · Location 5.0',
    highlights: 'Luxury · Great view · Quiet'
  }
];

const getTodayString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getNextDayString = (dateStr: string) => {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const faqs = [
  {
    question: 'What makes Little Affair a good hotel in Sariska for a relaxing getaway?',
    answer: "Little Affair offers a peaceful stay surrounded by nature, with comfortable stone villas and cottages, private outdoor spaces and a relaxing atmosphere. It's a lovely choice for guests looking to unwind in Sariska."
  },
  {
    question: 'What types of accommodation are available at Little Affair?',
    answer: 'You can choose from beautifully designed stone villas and cottages. Depending on your preference, selected stay options include private sit-outs, terraces and plunge pools for added comfort and privacy.'
  },
  {
    question: 'Does Little Affair offer a private swimming pool?',
    answer: 'Yes, Little Affair offers pool facilities for guests to relax and enjoy their stay. Selected villas and cottages also feature private plunge pools. Please check availability while booking.'
  },
  {
    question: 'Is Little Affair suitable for a family holiday in Sariska?',
    answer: 'Yes, Little Affair can be a comfortable choice for a family getaway. Its peaceful surroundings and private accommodation options make it a nice place to spend quality time together. Please confirm room occupancy before booking.'
  },
  {
    question: 'Can I stay at Little Affair while visiting Sariska Tiger Reserve?',
    answer: 'Yes, Little Affair is located in the Sariska region and can be considered for a nature-focused getaway while exploring Sariska Tiger Reserve. Please check the travel distance and safari arrangements with the property before your visit.'
  },
  {
    question: 'How can I book a room at Little Affair, a luxury resort in Sariska?',
    answer: 'You can contact Little Affair through the website, phone or WhatsApp to check room availability, pricing and booking options. Share your travel dates and number of guests to get assistance with your stay.'
  }
];

export function LandingPage() {
  const navigate = useNavigate();
  const [activeAmenityLightbox, setActiveAmenityLightbox] = useState<{
    amenityIndex: number;
    imageIndex: number;
  } | null>(null);
  const [thaliLightboxOpen, setThaliLightboxOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [isGalleryHovered, setIsGalleryHovered] = useState(false);
  const [visibleCards, setVisibleCards] = useState(2);
  const [activeGalleryModalImage, setActiveGalleryModalImage] = useState<string | null>(null);

  useEffect(() => {
    const updateVisible = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 768) {
          setVisibleCards(1);
        } else {
          setVisibleCards(2);
        }
      }
    };
    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  const maxGalleryIndex = Math.max(0, galleryItems.length - visibleCards);

  useEffect(() => {
    if (isGalleryHovered) return;
    const interval = setInterval(() => {
      setCurrentGalleryIndex((prev) => (prev >= maxGalleryIndex ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(interval);
  }, [isGalleryHovered, maxGalleryIndex]);

  const nextGallerySlide = () => {
    setCurrentGalleryIndex((prev) => (prev >= maxGalleryIndex ? 0 : prev + 1));
  };

  const prevGallerySlide = () => {
    setCurrentGalleryIndex((prev) => (prev <= 0 ? maxGalleryIndex : prev - 1));
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const todayStr = getTodayString();

  const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCheckInDate(val);
    setDateError('');

    if (val && val < todayStr) {
      setDateError('Check-in date cannot be in the past.');
      return;
    }

    if (val) {
      const minCheckOut = getNextDayString(val);
      if (checkOutDate && checkOutDate <= val) {
        setCheckOutDate(minCheckOut);
      }
    }
  };

  const handleCheckOutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCheckOutDate(val);
    setDateError('');

    if (val && val < todayStr) {
      setDateError('Check-out date cannot be in the past.');
      return;
    }

    if (checkInDate && val <= checkInDate) {
      setDateError('Check-out date must be after the check-in date.');
      return;
    }
  };

  const handleQuickBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (checkInDate && checkInDate < todayStr) {
      setDateError('Check-in date cannot be in the past.');
      return;
    }

    if (checkOutDate && checkOutDate < todayStr) {
      setDateError('Check-out date cannot be in the past.');
      return;
    }

    if (checkInDate && checkOutDate && checkOutDate <= checkInDate) {
      setDateError('Check-out date must be after the check-in date.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');
    setDateError('');
    const form = e.currentTarget;
    const formData = new FormData(form);
    const accessKey = (import.meta as any).env.VITE_WEB3FORMS_ACCESS_KEY;
    const sheetWebhook = (import.meta as any).env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;

    const dataObj: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (!dataObj[key]) {
        dataObj[key] = value.toString();
      } else {
        dataObj[key] = `${dataObj[key]}, ${value.toString()}`;
      }
    });

    const guestFullName = `${dataObj['First_Name'] || ''}`.trim() || 'Guest';
    const { subject: uniqueSubject, referenceId } = formatBookingSubject(
      guestFullName,
      dataObj['Check-in_Date'] || checkInDate,
      dataObj['Check-out_Date'] || checkOutDate
    );

    try {
      const promises = [];

      if (accessKey) {
        const web3FormData = new FormData();
        web3FormData.append('access_key', accessKey);
        web3FormData.append('subject', uniqueSubject);
        web3FormData.append('from_name', `${guestFullName} - Little Affair Sariska (Ads LP)`);
        web3FormData.append('name', guestFullName);
        if (dataObj['Email']) {
          web3FormData.append('email', dataObj['Email']);
          web3FormData.append('replyto', dataObj['Email']);
        }
        web3FormData.append('Booking_Reference', referenceId);
        web3FormData.append('Source', 'Google Ads Landing Page (/landingpage)');
        Object.entries(dataObj).forEach(([key, val]) => {
          if (key !== 'subject' && key !== 'access_key' && key !== 'from_name' && key !== 'replyto' && key !== 'name' && key !== 'email') {
            web3FormData.append(key, val);
          }
        });

        promises.push(
          fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              Accept: 'application/json'
            },
            body: web3FormData
          }).then(async (res) => {
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) {
              throw new Error(data?.message || `Email submission failed (status ${res.status})`);
            }
            return data;
          })
        );
      } else {
        throw new Error('Email service is not configured (missing VITE_WEB3FORMS_ACCESS_KEY).');
      }

      if (sheetWebhook) {
        const sheetFormData = new FormData();
        sheetFormData.append('Subject', uniqueSubject);
        sheetFormData.append('subject', uniqueSubject);
        sheetFormData.append('Booking_Reference', referenceId);
        sheetFormData.append('Source', 'Google Ads Landing Page (/landingpage)');
        Object.entries(dataObj).forEach(([key, val]) => sheetFormData.append(key, val));

        promises.push(
          fetch(sheetWebhook, {
            method: 'POST',
            mode: 'no-cors',
            body: sheetFormData
          })
        );
      }

      if (promises.length > 0) {
        await Promise.all(promises);
      }

      navigate('/thank-you');
    } catch (error: any) {
      console.error('Submission error:', error);
      setErrorMessage(error?.message || 'Network error. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f3eddf] overflow-x-hidden font-sans">
      <SEO
        title="Luxury Resort in Sariska – Experience a Boutique Jungle Stay | Little Affair Sariska"
        description="Welcome to Little Affair, a luxury resort in Sariska near Sariska Tiger Reserve. Enjoy a peaceful stay in private stone villas and cottages, a refreshing swimming pool, warm hospitality and a relaxing family escape amid nature and scenic surroundings."
        path="/landingpage"
        keywords="Little Affair Sariska, Luxury Resort in Sariska, Stone Villa Sariska, Boutique Jungle Stay Sariska, Sariska Tiger Safari Stay"
        noindex={true}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer
            }
          }))
        }}
      />

      {/* 1. HERO SECTION - "Luxury Resort in Sariska – Experience a Boutique Jungle Stay" written on an image (Check Availability button removed) */}
      <section className="relative min-h-[92dvh] md:min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#f3eddf] p-2 sm:p-4 pt-20 sm:pt-24">
        <div className="relative w-full min-h-[85dvh] md:min-h-[92dvh] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex items-center justify-center">
          <img
            src="https://i.postimg.cc/y829HSW-Z/Whats-App-Image-2024-02-26-at-10-25-54-243793df.jpg"
            onError={(e) => {
              e.currentTarget.src = '/recreation/AM1_2229.webp';
            }}
            alt="Luxury Resort in Sariska – Experience a Boutique Jungle Stay at Little Affair Sariska"
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/25" />

          <div className="relative z-20 text-center text-white px-4 sm:px-8 py-12 flex flex-col items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm tracking-widest uppercase font-medium text-white/90 mb-6"
            >
              <span>Sariska, Rajasthan</span>
              <span aria-hidden="true">·</span>
              <span>Luxury Stone Villas &amp; Cottages</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-medium mb-6 tracking-tight leading-[1.12] drop-shadow-xl"
              style={{ textWrap: 'balance' }}
            >
              Luxury Resort in Sariska – <span className="italic font-light text-[#f3eddf]">Experience a Boutique Jungle Stay</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base sm:text-xl md:text-2xl font-light mb-8 sm:mb-10 max-w-2xl text-white/90 leading-relaxed"
            >
              A Unit of Gaura Hospitality
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 w-full sm:w-auto justify-center"
            >
              <Link
                to="/book"
                className="bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-all font-semibold shadow-xl flex items-center justify-center gap-2 group text-sm sm:text-base whitespace-nowrap"
              >
                Book Your Stay
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:+917877083719"
                className="bg-black/35 backdrop-blur-md border border-white/35 text-white px-8 py-4 rounded-full hover:bg-black/55 transition-all font-medium text-sm sm:text-base flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STAY SECTION & 4 ROOM CATEGORIES */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Stay Intro Card with updated text */}
          <FadeIn>
            <div className="bg-white rounded-[2rem] md:rounded-[3.5rem] p-8 sm:p-12 md:p-16 shadow-xl text-center max-w-5xl mx-auto mb-16 md:mb-20 relative overflow-hidden">
              <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
                Accommodations
              </p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-6" style={{ textWrap: 'balance' }}>
                Luxury Stay in Sariska
              </h2>
              <div className="w-16 h-1 bg-accent mx-auto mb-8" />
              <p className="text-gray-700 font-light text-lg sm:text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto">
                Welcome to Little Affair, a luxury resort in Sariska near Sariska Tiger Reserve. Enjoy a peaceful stay in private stone villas and cottages, a refreshing swimming pool, warm hospitality and a relaxing family escape amid nature and scenic surroundings.
              </p>
            </div>
          </FadeIn>

          {/* Followed by heading - Luxury Villas & Cottages in Sariska */}
          <FadeIn className="text-center mb-10 md:mb-14">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-3" style={{ textWrap: 'balance' }}>
              Luxury Villas &amp; Cottages in Sariska
            </h3>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </FadeIn>

          {/* 4 Room Categories - Clicking Explore Villa opens /stay/:slug with category-specific content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {ROOM_CATEGORIES.map((option, idx) => (
              <FadeIn key={option.slug} delay={idx * 0.1} className="h-full">
                <Link
                  to={`/stay/${option.slug}`}
                  className="group bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                    <img
                      src={option.coverImage}
                      alt={`${option.title} - ${option.subtitle}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-accent w-10 h-10 rounded-full flex items-center justify-center shadow-md group-hover:bg-accent group-hover:text-white transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between text-center sm:text-left">
                    <div>
                      <h4 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-2 group-hover:text-accent transition-colors">
                        {option.title}
                      </h4>
                      <p className="text-gray-600 font-light text-base sm:text-lg">
                        {option.subtitle}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-center sm:justify-between text-xs uppercase tracking-widest font-semibold text-accent">
                      <span>Explore Villa</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RECREATION SECTION - 5 final amenities; clicking any opens Lightbox with 4 images of that amenity */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-sm">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
              Leisure &amp; Amenities
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-4">
              Recreation
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {recreationItems.map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.08}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveAmenityLightbox({ amenityIndex: idx, imageIndex: 0 })
                  }
                  className="w-full text-left group block rounded-[2rem] overflow-hidden bg-[#f3eddf]/60 hover:bg-[#f3eddf] shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 bg-white/95 text-gray-900 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold shadow-lg">
                        <Images className="w-4 h-4 text-accent" /> View 4 Photos
                      </span>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 text-center">
                    <h3 className="text-xl sm:text-2xl font-serif text-gray-900 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GUEST EXPERIENCE & GALLERY SECTION - Auto Slider + Direct Visit Gallery Button */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-sm overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
              Gallery &amp; Moments
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-4" style={{ textWrap: 'balance' }}>
              Guest Experience at Little Affair
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto mb-6" />
            <p className="text-gray-600 font-light text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Real moments from Little Affair: crystal pool relaxation with guests, open Gypsy jungle safaris, lakeside high tea, starlit night dinner setups, and cozy stone villa rooms.
            </p>
          </FadeIn>

          {/* Auto Slider Container */}
          <div
            className="relative px-1 sm:px-2"
            onMouseEnter={() => setIsGalleryHovered(true)}
            onMouseLeave={() => setIsGalleryHovered(false)}
          >
            {/* Prev Arrow */}
            <button
              type="button"
              onClick={prevGallerySlide}
              aria-label="Previous gallery slide"
              className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white text-gray-800 shadow-xl border border-gray-200 flex items-center justify-center hover:bg-accent hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={nextGallerySlide}
              aria-label="Next gallery slide"
              className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white text-gray-800 shadow-xl border border-gray-200 flex items-center justify-center hover:bg-accent hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Slider Track Viewport */}
            <div className="overflow-hidden rounded-[2.5rem] py-2">
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{
                  transform: `translateX(-${currentGalleryIndex * (100 / visibleCards)}%)`
                }}
              >
                {galleryItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="w-full md:w-1/2 shrink-0 px-2 sm:px-3.5"
                  >
                    <div className="bg-white rounded-[2.25rem] sm:rounded-[2.75rem] p-4 sm:p-5 shadow-xl hover:shadow-2xl transition-all duration-300 border border-black/5 flex flex-col h-full">
                      {/* Big Clear Image */}
                      <div
                        onClick={() => setActiveGalleryModalImage(item.image)}
                        className="w-full h-[400px] sm:h-[460px] md:h-[500px] rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden bg-gray-100 relative group cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="inline-flex items-center gap-2 bg-white/95 text-gray-900 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold shadow-lg">
                            <ZoomIn className="w-4 h-4 text-accent" /> View Photo
                          </span>
                        </div>
                      </div>

                      {/* Image Text at Bottom */}
                      <div className="w-full pt-4 px-2 pb-1 flex flex-col justify-between flex-grow">
                        <div className="flex items-center justify-between gap-3 mb-1.5">
                          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
                            {item.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveGalleryModalImage(item.image)}
                            className="inline-flex items-center gap-1 text-xs uppercase tracking-widest font-semibold text-accent hover:text-accent-dark shrink-0 cursor-pointer"
                          >
                            <span>Enlarge</span>
                            <ZoomIn className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-gray-900 font-medium leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 font-light mt-1.5 leading-relaxed line-clamp-2">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {Array.from({ length: maxGalleryIndex + 1 }).map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setCurrentGalleryIndex(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentGalleryIndex === dotIdx
                      ? 'w-8 bg-accent'
                      : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Direct Option to Visit Gallery Page */}
          <div className="text-center mt-10 md:mt-14">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-white px-8 sm:px-10 py-4 rounded-full text-sm font-semibold uppercase tracking-widest shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FARM-TO-TABLE SECTION - Updated philosophy text + Thali card + Reel https://www.instagram.com/reel/DW8vzjmD33I/ */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
              Farm-to-Table Gastronomy
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-4">
              Our Culinary Delights
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto mb-8" />
            <p className="text-gray-700 font-light text-base sm:text-lg md:text-xl leading-relaxed max-w-4xl mx-auto">
              At Little Affair, we believe the freshest flavours come straight from the land. Our farm-to-table philosophy celebrates seasonal vegetables and ingredients that are either grown on-site or sourced locally from the surrounding villages. Freshly prepared with care, every meal brings you closer to the authentic flavours of the region, celebrating local produce, traditional goodness, and the simple joy of eating fresh.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch max-w-5xl mx-auto">
            {/* Thali Image Card */}
            <FadeIn delay={0.1} className="h-full flex flex-col">
              <div className="bg-white rounded-[2.5rem] p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between w-full max-w-md mx-auto border border-black/5 h-full">
                <div
                  onClick={() => setThaliLightboxOpen(true)}
                  className="w-full h-[500px] sm:h-[540px] rounded-[1.75rem] overflow-hidden bg-gray-100 relative group cursor-pointer"
                >
                  <img
                    src="/gallery/IMG_7755.webp"
                    alt="Traditional Indian &amp; Rajasthani Thali"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 bg-white/95 text-gray-900 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold shadow-lg">
                      <ZoomIn className="w-4 h-4 text-accent" /> View Photo
                    </span>
                  </div>
                </div>

                <div className="w-full pt-4 px-2 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl text-gray-900 leading-snug">
                      Traditional Indian &amp; Rajasthani Thali
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 font-light mt-0.5">
                      Authentic regional delicacies
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setThaliLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-accent hover:text-accent-dark shrink-0 cursor-pointer"
                  >
                    <span>View</span>
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </FadeIn>

            {/* Culinary Instagram Reel */}
            <FadeIn delay={0.2} className="h-full flex flex-col">
              <div className="bg-white rounded-[2.5rem] p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between w-full max-w-md mx-auto border border-black/5 h-full">
                <div className="w-full h-[500px] sm:h-[540px] rounded-[1.75rem] overflow-hidden bg-black flex items-center justify-center">
                  <iframe
                    src="https://www.instagram.com/reel/DW8vzjmD33I/embed"
                    title="Little Affair Farm-to-Table Culinary Reel"
                    className="w-full h-full border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                <div className="w-full pt-4 px-2 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl text-gray-900 leading-snug">
                      Farm-to-Table Gastronomy
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 font-light mt-0.5">
                      Fresh from our kitchen
                    </p>
                  </div>
                  <a
                    href="https://www.instagram.com/reel/DW8vzjmD33I/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-accent hover:text-accent-dark shrink-0"
                  >
                    <span>Watch Reel</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 7. EXPERIENCE AND ADVENTURE - First heading is Sariska Tiger Safari with new image */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-sm">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
              Discover
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-4">
              Experience and Adventure
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiencesList.map((exp, index) => (
              <FadeIn key={index} delay={index * 0.1} className="h-full">
                <Link to={`/experiences/${exp.slug}`} className="block h-full">
                  <div className="bg-[#f3eddf]/45 rounded-[2.5rem] overflow-hidden shadow-xl h-full flex flex-col group hover:-translate-y-2 transition-transform duration-300 border border-black/5">
                    <div className="h-64 overflow-hidden relative">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white uppercase tracking-widest text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2">
                          Know More <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                        <exp.icon className="w-6 h-6 text-accent" />
                      </div>
                    </div>
                    <div className="p-8 bg-white flex flex-col flex-grow">
                      <h3 className="text-2xl font-serif text-gray-900 mb-4">
                        {exp.title}
                      </h3>
                      <p className="text-gray-600 font-light text-base leading-relaxed flex-grow mb-6">
                        {exp.description}
                      </p>
                      <div className="flex items-center text-accent text-sm font-semibold uppercase tracking-widest gap-2 group-hover:text-accent-dark transition-colors mt-auto">
                        Know More{' '}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION - Frequently Asked Questions */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white/60">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
              Need Help?
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-4" style={{ textWrap: 'balance' }}>
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </FadeIn>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="bg-white rounded-2xl md:rounded-3xl border border-black/5 shadow-md hover:shadow-lg transition-all overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-serif text-lg sm:text-xl text-gray-900 font-medium leading-snug">
                        {idx + 1}. {faq.question}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? 'bg-accent text-white rotate-180' : 'bg-[#f3eddf] text-gray-700'
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-1 text-gray-600 font-light text-base sm:text-lg leading-relaxed border-t border-gray-100">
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

      {/* 8. WHAT OUR GUESTS SAY ABOUT US - Real Google Reviews + Single Client Video Testimonial */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-sm font-medium text-gray-700">
              <span className="font-semibold text-gray-900">Google Reviews</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-amber-500 font-semibold tabular-nums">
                5.0 <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-gray-600">Little Affair Sariska</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-4" style={{ textWrap: 'balance' }}>
              What our Guests say about us
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </FadeIn>

          {/* Real Google Reviews Grid from Attached Screenshots */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 md:mb-24">
            {googleReviews.map((review, idx) => (
              <FadeIn key={idx} delay={idx * 0.08} className="h-full">
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-lg h-full flex flex-col justify-between border border-black/5">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-full font-sans font-semibold flex items-center justify-center text-base shrink-0 ${review.avatarBg}`}
                        >
                          {review.avatar}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-base leading-snug">
                            {review.name}
                          </h4>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
                            <span>{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-gray-900 tabular-nums shrink-0">
                        {review.score}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>

                    <p className="text-gray-700 font-normal text-sm sm:text-[15px] leading-relaxed mb-5">
                      {review.text}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 space-y-1 text-xs text-gray-600">
                    {review.tripType && (
                      <p>
                        <span className="font-semibold text-gray-800">Trip type:</span>{' '}
                        {review.tripType}
                      </p>
                    )}
                    <p className="tabular-nums">
                      <span className="font-semibold text-gray-800">{review.ratings}</span>
                    </p>
                    {review.highlights && (
                      <p>
                        <span className="font-semibold text-gray-800">Hotel highlights:</span>{' '}
                        {review.highlights}
                      </p>
                    )}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* 1 Video Testimonial of Client (https://www.instagram.com/reel/DXRbWOGgXXz/) */}
          <FadeIn className="text-center mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">
              Watch Real Guest Stories
            </p>
            <h3 className="text-3xl sm:text-4xl font-serif text-gray-900">
              Client Video Testimonial
            </h3>
          </FadeIn>

          <div className="max-w-md mx-auto">
            <FadeIn>
              <div className="bg-white rounded-[2rem] p-4 sm:p-5 shadow-xl flex flex-col items-center">
                <div className="w-full rounded-[1.5rem] overflow-hidden bg-black">
                  <iframe
                    src="https://www.instagram.com/reel/DXRbWOGgXXz/embed"
                    title="Guest Video Testimonial"
                    className="w-full h-[540px] sm:h-[580px] border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="w-full pt-4 px-2 flex items-center justify-between">
                  <span className="font-serif text-lg text-gray-900">
                    Guest Video Review
                  </span>
                  <a
                    href="https://www.instagram.com/reel/DXRbWOGgXXz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-accent hover:text-accent-dark"
                  >
                    <span>View Reel</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 9. DIRECT RESERVATION / INQUIRY FORM */}
      <section id="quick-book" className="py-16 md:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] p-6 sm:p-10 md:p-16 shadow-2xl relative overflow-hidden">
              <div className="text-center mb-10">
                <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">
                  Direct Resort Inquiry
                </p>
                <h2 className="text-3xl sm:text-5xl font-serif text-gray-900 mb-3">
                  Plan Your <span className="italic text-accent">Sariska Getaway</span>
                </h2>
                <p className="text-gray-600 font-light text-sm sm:text-base max-w-xl mx-auto">
                  Share your preferred dates below for our best direct tariff and personalized itinerary.
                </p>
              </div>

              <form onSubmit={handleQuickBookingSubmit} className="space-y-6">
                {dateError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                    {dateError}
                  </div>
                )}
                {errorMessage && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Full Name *</label>
                    <input
                      required
                      type="text"
                      name="First_Name"
                      placeholder="Your Name"
                      className="w-full bg-[#f8f5f0] border border-transparent rounded-xl px-4 py-3.5 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone / WhatsApp *</label>
                    <input
                      required
                      type="tel"
                      name="Phone"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-[#f8f5f0] border border-transparent rounded-xl px-4 py-3.5 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address *</label>
                    <input
                      required
                      type="email"
                      name="Email"
                      placeholder="you@example.com"
                      className="w-full bg-[#f8f5f0] border border-transparent rounded-xl px-4 py-3.5 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Number of Guests *</label>
                    <input
                      required
                      type="number"
                      min="1"
                      name="Number_of_Guests"
                      placeholder="2"
                      className="w-full bg-[#f8f5f0] border border-transparent rounded-xl px-4 py-3.5 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Check-in Date *</label>
                    <input
                      required
                      type="date"
                      name="Check-in_Date"
                      min={todayStr}
                      value={checkInDate}
                      onChange={handleCheckInChange}
                      className="w-full bg-[#f8f5f0] border border-transparent rounded-xl px-4 py-3.5 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Check-out Date *</label>
                    <input
                      required
                      type="date"
                      name="Check-out_Date"
                      min={checkInDate ? getNextDayString(checkInDate) : todayStr}
                      value={checkOutDate}
                      onChange={handleCheckOutChange}
                      className="w-full bg-[#f8f5f0] border border-transparent rounded-xl px-4 py-3.5 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="Traveling_with_pet"
                      value="Yes"
                      className="w-5 h-5 accent-accent rounded"
                    />
                    <span className="text-sm text-gray-700 inline-flex items-center gap-1.5">
                      <PawPrint className="w-4 h-4 text-accent" /> Traveling with a Pet
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="Traveling_with_children"
                      value="Yes"
                      className="w-5 h-5 accent-accent rounded"
                    />
                    <span className="text-sm text-gray-700">Traveling with Children</span>
                  </label>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-10 py-4 rounded-full uppercase tracking-widest text-sm font-semibold transition-all shadow-xl disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Reserve Your Stay <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <a
                    href="tel:+917877083719"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-accent transition-colors"
                  >
                    <Phone className="w-4 h-4 text-accent" /> Or call directly: +91 78770 83719
                  </a>
                </div>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Lightbox for Recreation Amenities (4 images per amenity) */}
      <AnimatePresence>
        {activeAmenityLightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4"
            onClick={() => setActiveAmenityLightbox(null)}
          >
            <button
              className="absolute top-5 right-5 text-white/75 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-[101]"
              onClick={() => setActiveAmenityLightbox(null)}
            >
              <X className="w-8 h-8" />
            </button>

            {(() => {
              const currentAmenity = recreationItems[activeAmenityLightbox.amenityIndex];
              const currentImages = currentAmenity.images;
              const currentIdx = activeAmenityLightbox.imageIndex;

              return (
                <div
                  className="max-w-5xl w-full flex flex-col items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="mb-4 text-center text-white">
                    <h4 className="font-serif text-2xl sm:text-3xl">
                      {currentAmenity.title}
                    </h4>
                    <p className="text-xs uppercase tracking-widest text-white/60 mt-1">
                      Photo {currentIdx + 1} of {currentImages.length}
                    </p>
                  </div>

                  <div className="relative w-full flex items-center justify-center">
                    <button
                      type="button"
                      className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-black/50 hover:bg-black/80 transition-colors z-[101]"
                      onClick={() =>
                        setActiveAmenityLightbox({
                          amenityIndex: activeAmenityLightbox.amenityIndex,
                          imageIndex:
                            (currentIdx - 1 + currentImages.length) % currentImages.length
                        })
                      }
                    >
                      <ChevronLeft className="w-8 h-8" />
                    </button>

                    <motion.img
                      key={`${activeAmenityLightbox.amenityIndex}-${currentIdx}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25 }}
                      src={currentImages[currentIdx]}
                      alt={`${currentAmenity.title} ${currentIdx + 1}`}
                      className="max-h-[62vh] max-w-[85vw] object-contain rounded-2xl shadow-2xl"
                    />

                    <button
                      type="button"
                      className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-black/50 hover:bg-black/80 transition-colors z-[101]"
                      onClick={() =>
                        setActiveAmenityLightbox({
                          amenityIndex: activeAmenityLightbox.amenityIndex,
                          imageIndex: (currentIdx + 1) % currentImages.length
                        })
                      }
                    >
                      <ChevronRight className="w-8 h-8" />
                    </button>
                  </div>

                  {/* 4-Image Thumbnail Strip inside Lightbox */}
                  <div className="grid grid-cols-4 gap-3 mt-6 max-w-xl w-full px-2">
                    {currentImages.slice(0, 4).map((thumb, tIdx) => (
                      <button
                        key={tIdx}
                        type="button"
                        onClick={() =>
                          setActiveAmenityLightbox({
                            amenityIndex: activeAmenityLightbox.amenityIndex,
                            imageIndex: tIdx
                          })
                        }
                        className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${currentIdx === tIdx
                            ? 'border-accent scale-105 shadow-lg'
                            : 'border-white/20 opacity-65 hover:opacity-100'
                          }`}
                      >
                        <img
                          src={thumb}
                          alt={`${currentAmenity.title} thumbnail ${tIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox for Thali Image */}
      <AnimatePresence>
        {thaliLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setThaliLightboxOpen(false)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-[101]"
              onClick={() => setThaliLightboxOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>

            <div
              className="max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src="/gallery/IMG_7755.webp"
                alt="Traditional Indian & Rajasthani Thali"
                className="max-h-[78vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
              />
              <div className="mt-4 text-center text-white">
                <h4 className="font-serif text-xl sm:text-2xl">
                  Traditional Indian &amp; Rajasthani Thali
                </h4>
                <p className="text-sm text-white/75 font-light mt-1">
                  Authentic regional delicacies prepared fresh for every guest.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Lightbox for Gallery Modal Image */}
      <AnimatePresence>
        {activeGalleryModalImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setActiveGalleryModalImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-[101]"
              onClick={() => setActiveGalleryModalImage(null)}
            >
              <X className="w-8 h-8" />
            </button>

            <div
              className="max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={activeGalleryModalImage}
                alt="Guest Experience Preview"
                className="max-h-[72vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
              />
              {(() => {
                const activeItem = galleryItems.find((g) => g.image === activeGalleryModalImage);
                if (!activeItem) return null;
                return (
                  <div className="mt-4 text-center text-white max-w-2xl px-4">
                    <span className="text-xs uppercase tracking-widest text-accent font-semibold">
                      {activeItem.category}
                    </span>
                    <h4 className="font-serif text-xl sm:text-2xl md:text-3xl mt-1">
                      {activeItem.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-white/80 font-light mt-1">
                      {activeItem.subtitle}
                    </p>
                  </div>
                );
              })()}
              <div className="mt-4 flex items-center gap-4">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-gray-100 transition-colors shadow-lg"
                >
                  View Full Gallery <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
