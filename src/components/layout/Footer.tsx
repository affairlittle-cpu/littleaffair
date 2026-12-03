import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { ROOM_CATEGORIES } from '../../pages/Stay';
import { EXPERIENCES_LIST } from '../../pages/Experiences';

const resortLinks = [
  { name: 'About Us', path: '/about' },
  { name: 'Dining', path: '/dining' },
  { name: 'Recreation', path: '/recreation' },
  { name: 'Places to Visit', path: '/places' },
  { name: 'Weather Guide', path: '/weather' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Blog', path: '/blog' },
  { name: 'Book Your Stay', path: '/book' }
];

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Little+Affair+Sariska+Village+Ghewar+Tehla+Rajasthan';

export function Footer() {
  return (
    <footer className="bg-[#181716] text-white pt-20 pb-10 relative overflow-hidden">
      {/* Subtle warm radial glow & Sariska Tiger wilderness motif */}
      <div className="absolute top-0 right-0 w-[32rem] h-[32rem] bg-accent/10 rounded-full filter blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none" />
      <img
        src="/footer-tiger.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={412}
        height={444}
        className="pointer-events-none select-none absolute right-2 sm:right-8 lg:right-14 top-10 lg:top-8 w-60 sm:w-72 lg:w-[22rem] opacity-[0.12] object-contain"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_0.85fr_1.35fr] gap-10 lg:gap-7 pb-14 border-b border-white/10">
          {/* Column 1: Brand & AEO/GEO Entity Summary */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <img
                src="https://i.postimg.cc/Dw83L9Cz/final-1-150x150.jpg"
                alt="Little Affair Sariska Logo"
                className="h-16 w-16 object-contain rounded-xl bg-white p-1 shadow-sm"
              />
              <div>
                <p className="font-serif text-xl text-white font-medium leading-tight group-hover:text-[#f3eddf] transition-colors">
                  Little Affair Sariska
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400 mt-0.5">
                  A Unit of Gaura Hospitality
                </p>
              </div>
            </Link>

            <p className="text-gray-300 font-light text-sm leading-relaxed">
              Little Affair Sariska is a family-run eco-luxury wildlife resort near Sariska Tiger Reserve in Tehla, Alwar, Rajasthan—featuring 6 handcrafted stone villas, 4 stone cottages, private pool stays, an outdoor swimming pool, and curated jungle safaris.
            </p>

            {/* Direct Contact Details */}
            <div className="space-y-2 text-sm pt-0.5">
              <a
                href="tel:+917877083719"
                className="flex items-center gap-2.5 text-gray-200 hover:text-[#f3eddf] font-medium transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>+91 78770 83719</span>
              </a>
              <a
                href="mailto:info@littleaffairsariska.com"
                className="flex items-center gap-2.5 text-gray-300 hover:text-[#f3eddf] transition-colors break-all w-fit"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>info@littleaffairsariska.com</span>
              </a>
            </div>

            {/* Social & Location Icons */}
            <div className="flex items-center gap-3.5 pt-1">
              <a
                href="https://www.instagram.com/littleaffairsariska/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Little Affair Sariska on Instagram"
                title="Instagram"
                className="w-11 h-11 rounded-full inline-flex items-center justify-center bg-white/5 border border-white/15 text-gray-200 hover:bg-gradient-to-tr hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:border-transparent hover:text-white hover:scale-110 shadow-sm transition-all duration-300"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/littleaffairsariska"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Little Affair Sariska on Facebook"
                title="Facebook"
                className="w-11 h-11 rounded-full inline-flex items-center justify-center bg-white/5 border border-white/15 text-gray-200 hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white hover:scale-110 shadow-sm transition-all duration-300"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Little Affair Sariska on Google Maps"
                title="Google Maps"
                className="w-11 h-11 rounded-full inline-flex items-center justify-center bg-white/5 border border-white/15 text-gray-200 hover:bg-[#34A853] hover:border-[#34A853] hover:text-white hover:scale-110 shadow-sm transition-all duration-300"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Luxury Stay Pages */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] mb-5 text-white uppercase font-serif border-b border-white/10 pb-3 inline-block">
              Luxury Stay
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/stay"
                  className="text-sm font-light text-gray-300 hover:text-[#f3eddf] transition-colors block"
                >
                  All Accommodations
                </Link>
              </li>
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.slug}>
                  <Link
                    to={`/stay/${room.slug}`}
                    className="text-sm font-light text-gray-400 hover:text-[#f3eddf] transition-colors block leading-snug"
                  >
                    {room.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Experiences */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] mb-5 text-white uppercase font-serif border-b border-white/10 pb-3 inline-block">
              Experiences
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/experiences"
                  className="text-sm font-light text-gray-300 hover:text-[#f3eddf] transition-colors block"
                >
                  All Experiences
                </Link>
              </li>
              {EXPERIENCES_LIST.map((exp) => (
                <li key={exp.slug}>
                  <Link
                    to={`/experiences/${exp.slug}`}
                    className="text-sm font-light text-gray-400 hover:text-[#f3eddf] transition-colors block leading-snug"
                  >
                    {exp.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Explore Resort (All Other Pages) */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] mb-5 text-white uppercase font-serif border-b border-white/10 pb-3 inline-block">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {resortLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm font-light text-gray-400 hover:text-[#f3eddf] transition-colors block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Location & Distance */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-white uppercase font-serif border-b border-white/10 pb-3 inline-block">
              Location
            </h4>

            <address className="not-italic text-sm text-gray-300 font-light leading-relaxed">
              <strong className="text-white font-medium block mb-1">Little Affair Sariska</strong>
              Village Ghewar, Tehla, Rajgarh, Alwar, Rajasthan 301410, India
            </address>

            <div className="bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-1.5">
              <ul className="divide-y divide-white/10 text-xs">
                <li className="py-2 flex items-center justify-between gap-3">
                  <span className="text-gray-300 font-normal">Jaipur</span>
                  <span className="text-[#f3eddf] font-medium tabular-nums whitespace-nowrap">~115 km (2.30 hrs)</span>
                </li>
                <li className="py-2 flex items-center justify-between gap-3">
                  <span className="text-gray-300 font-normal">Gurugram</span>
                  <span className="text-[#f3eddf] font-medium tabular-nums whitespace-nowrap">~195 km (3 hrs)</span>
                </li>
                <li className="py-2 flex items-center justify-between gap-3">
                  <span className="text-gray-300 font-normal">Delhi</span>
                  <span className="text-[#f3eddf] font-medium tabular-nums whitespace-nowrap">~260 km (4:30 hrs)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policy Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-xs text-gray-500 font-light">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} Little Affair Sariska · A Unit of Gaura Hospitality. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/cancellation-policy" className="hover:text-white transition-colors">
              Cancellation &amp; Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
