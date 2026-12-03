import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight, Calendar } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { ROOM_CATEGORIES } from '../../pages/Stay';
import { EXPERIENCES_LIST } from '../../pages/Experiences';

const navLinks = [
  { name: 'ABOUT US', path: '/about' },
  { name: 'STAY', path: '/stay' },
  { name: 'EXPERIENCES', path: '/experiences' },
  { name: 'PLACES TO VISIT', path: '/places' },
];

const subMenuLinks = [
  { name: 'Weather', path: '/weather' },
  { name: 'Dining', path: '/dining' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Blog', path: '/blog' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stayMenuOpen, setStayMenuOpen] = useState(false);
  const [mobileStayOpen, setMobileStayOpen] = useState(false);
  const [expMenuOpen, setExpMenuOpen] = useState(false);
  const [mobileExpOpen, setMobileExpOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isSolid = isScrolled || !isHome || mobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setStayMenuOpen(false);
    setMobileStayOpen(false);
    setExpMenuOpen(false);
    setMobileExpOpen(false);
    setMoreMenuOpen(false);
  }, [location.pathname]);

  const navClass = cn(
    'fixed w-full z-50 transition-all duration-300',
    isSolid
      ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-b border-black/5 py-2'
      : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent py-3'
  );

  const getLinkClass = (path: string, startsWith = false) => {
    const isActive = startsWith
      ? location.pathname.startsWith(path)
      : location.pathname === path;

    return cn(
      'relative py-2 text-xs lg:text-[13px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap',
      isSolid
        ? isActive
          ? 'text-accent'
          : 'text-gray-800 hover:text-accent'
        : isActive
          ? 'text-[#f3eddf]'
          : 'text-white/95 hover:text-[#f3eddf]'
    );
  };

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center group">
            <img
              className="h-14 md:h-16 w-auto object-contain rounded-xl bg-white/95 p-1 shadow-sm transition-transform duration-200 group-hover:scale-105"
              src="https://i.postimg.cc/Dw83L9Cz/final-1-150x150.jpg"
              alt="Little Affair Sariska"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-5 lg:space-x-8">
            {navLinks.map((link) =>
              link.path === '/stay' ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setStayMenuOpen(true)}
                  onMouseLeave={() => setStayMenuOpen(false)}
                >
                  <Link
                    to={link.path}
                    className={cn(getLinkClass(link.path, true), 'flex items-center gap-1')}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-200',
                        stayMenuOpen && 'rotate-180'
                      )}
                    />
                  </Link>

                  <AnimatePresence>
                    {stayMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full pt-3 w-[380px]"
                      >
                        <div className="bg-white/98 backdrop-blur-xl shadow-2xl rounded-2xl p-2.5 border border-black/5">
                          <div className="flex items-center justify-between px-3 pt-1.5 pb-2 mb-1 border-b border-gray-100">
                            <span className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                              Luxury Accommodations
                            </span>
                            <Link
                              to="/stay"
                              className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 hover:text-accent transition-colors"
                            >
                              View All
                            </Link>
                          </div>
                          <div className="space-y-1">
                            {ROOM_CATEGORIES.map((room) => {
                              const isCurrentRoom = location.pathname === `/stay/${room.slug}`;
                              return (
                                <Link
                                  key={room.slug}
                                  to={`/stay/${room.slug}`}
                                  className={cn(
                                    'group flex items-center gap-3 p-2 rounded-xl transition-all duration-200',
                                    isCurrentRoom
                                      ? 'bg-[#f3eddf] text-accent'
                                      : 'hover:bg-[#f3eddf]/65'
                                  )}
                                >
                                  <img
                                    src={room.coverImage}
                                    alt={room.title}
                                    className="w-14 h-11 rounded-lg object-cover shrink-0 shadow-sm"
                                  />
                                  <div className="min-w-0 flex-grow">
                                    <p
                                      className={cn(
                                        'font-serif text-sm font-medium truncate transition-colors',
                                        isCurrentRoom
                                          ? 'text-accent'
                                          : 'text-gray-900 group-hover:text-accent'
                                      )}
                                    >
                                      {room.title}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate font-light">
                                      {room.subtitle}
                                    </p>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : link.path === '/experiences' ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setExpMenuOpen(true)}
                  onMouseLeave={() => setExpMenuOpen(false)}
                >
                  <Link
                    to={link.path}
                    className={cn(getLinkClass(link.path, true), 'flex items-center gap-1')}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-200',
                        expMenuOpen && 'rotate-180'
                      )}
                    />
                  </Link>

                  <AnimatePresence>
                    {expMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full pt-3 w-[380px]"
                      >
                        <div className="bg-white/98 backdrop-blur-xl shadow-2xl rounded-2xl p-2.5 border border-black/5">
                          <div className="flex items-center justify-between px-3 pt-1.5 pb-2 mb-1 border-b border-gray-100">
                            <span className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                              Curated Experiences
                            </span>
                            <Link
                              to="/experiences"
                              className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 hover:text-accent transition-colors"
                            >
                              View All
                            </Link>
                          </div>
                          <div className="space-y-1">
                            {EXPERIENCES_LIST.map((exp) => {
                              const isCurrentExp = location.pathname === `/experiences/${exp.slug}`;
                              return (
                                <Link
                                  key={exp.slug}
                                  to={`/experiences/${exp.slug}`}
                                  className={cn(
                                    'group flex items-center gap-3 p-2 rounded-xl transition-all duration-200',
                                    isCurrentExp
                                      ? 'bg-[#f3eddf] text-accent'
                                      : 'hover:bg-[#f3eddf]/65'
                                  )}
                                >
                                  <img
                                    src={exp.image}
                                    alt={exp.title}
                                    className="w-14 h-11 rounded-lg object-cover shrink-0 shadow-sm"
                                  />
                                  <div className="min-w-0 flex-grow">
                                    <p
                                      className={cn(
                                        'font-serif text-sm font-medium truncate transition-colors',
                                        isCurrentExp
                                          ? 'text-accent'
                                          : 'text-gray-900 group-hover:text-accent'
                                      )}
                                    >
                                      {exp.title}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate font-light">
                                      {exp.category} · {exp.duration}
                                    </p>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link key={link.name} to={link.path} className={getLinkClass(link.path)}>
                  {link.name}
                </Link>
              )
            )}

            {/* Dropdown for More */}
            <div
              className="relative"
              onMouseEnter={() => setMoreMenuOpen(true)}
              onMouseLeave={() => setMoreMenuOpen(false)}
            >
              <button className={cn(getLinkClass('/more'), 'flex items-center gap-1 cursor-pointer')}>
                <span>MORE</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-200',
                    moreMenuOpen && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {moreMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 lg:left-0 top-full pt-3 w-52"
                  >
                    <div className="bg-white/98 backdrop-blur-xl shadow-2xl rounded-2xl p-2 border border-black/5 space-y-0.5">
                      {subMenuLinks.map((link) => {
                        const isActiveSub = location.pathname === link.path;
                        return (
                          <Link
                            key={link.name}
                            to={link.path}
                            className={cn(
                              'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors',
                              isActiveSub
                                ? 'bg-[#f3eddf] text-accent'
                                : 'text-gray-700 hover:bg-[#f3eddf]/65 hover:text-accent'
                            )}
                          >
                            <span>{link.name}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/book"
              className="bg-accent hover:bg-accent-dark text-white px-5 lg:px-6 py-2.5 rounded-full text-xs lg:text-[13px] font-semibold tracking-wider uppercase transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2 whitespace-nowrap border border-white/15"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>BOOK NOW</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className={cn(
                'p-2.5 rounded-full transition-colors',
                isSolid
                  ? 'text-gray-800 bg-gray-100 hover:bg-gray-200'
                  : 'text-white bg-black/25 backdrop-blur-md hover:bg-black/40'
              )}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#fbf9f5] border-t border-black/5 shadow-2xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-1.5 max-h-[82vh] overflow-y-auto">
              {navLinks.map((link) =>
                link.path === '/stay' ? (
                  <div key={link.name} className="rounded-2xl bg-white border border-black/5 overflow-hidden">
                    <div className="flex items-center justify-between">
                      <Link
                        to={link.path}
                        className={cn(
                          'flex-grow px-4 py-3.5 text-sm font-semibold tracking-wider uppercase',
                          location.pathname.startsWith('/stay') ? 'text-accent' : 'text-gray-800'
                        )}
                      >
                        {link.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileStayOpen((prev) => !prev)}
                        aria-label="Toggle Stay options"
                        className="px-4 py-3.5 text-gray-600 hover:text-accent"
                      >
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 transition-transform duration-200',
                            mobileStayOpen && 'rotate-180'
                          )}
                        />
                      </button>
                    </div>
                    {mobileStayOpen && (
                      <div className="px-2.5 pb-2.5 space-y-1.5 border-t border-gray-100 pt-2">
                        {ROOM_CATEGORIES.map((room) => (
                          <Link
                            key={room.slug}
                            to={`/stay/${room.slug}`}
                            className={cn(
                              'flex items-center gap-3 p-2 rounded-xl transition-colors',
                              location.pathname === `/stay/${room.slug}`
                                ? 'bg-[#f3eddf] text-accent'
                                : 'bg-gray-50/70 hover:bg-[#f3eddf]/60 text-gray-800'
                            )}
                          >
                            <img
                              src={room.coverImage}
                              alt={room.title}
                              className="w-11 h-9 rounded-lg object-cover shrink-0"
                            />
                            <span className="text-sm font-serif font-medium leading-snug">
                              {room.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : link.path === '/experiences' ? (
                  <div key={link.name} className="rounded-2xl bg-white border border-black/5 overflow-hidden">
                    <div className="flex items-center justify-between">
                      <Link
                        to={link.path}
                        className={cn(
                          'flex-grow px-4 py-3.5 text-sm font-semibold tracking-wider uppercase',
                          location.pathname.startsWith('/experiences') ? 'text-accent' : 'text-gray-800'
                        )}
                      >
                        {link.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileExpOpen((prev) => !prev)}
                        aria-label="Toggle Experiences options"
                        className="px-4 py-3.5 text-gray-600 hover:text-accent"
                      >
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 transition-transform duration-200',
                            mobileExpOpen && 'rotate-180'
                          )}
                        />
                      </button>
                    </div>
                    {mobileExpOpen && (
                      <div className="px-2.5 pb-2.5 space-y-1.5 border-t border-gray-100 pt-2">
                        {EXPERIENCES_LIST.map((exp) => (
                          <Link
                            key={exp.slug}
                            to={`/experiences/${exp.slug}`}
                            className={cn(
                              'flex items-center gap-3 p-2 rounded-xl transition-colors',
                              location.pathname === `/experiences/${exp.slug}`
                                ? 'bg-[#f3eddf] text-accent'
                                : 'bg-gray-50/70 hover:bg-[#f3eddf]/60 text-gray-800'
                            )}
                          >
                            <img
                              src={exp.image}
                              alt={exp.title}
                              className="w-11 h-9 rounded-lg object-cover shrink-0"
                            />
                            <span className="text-sm font-serif font-medium leading-snug">
                              {exp.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      'block px-4 py-3.5 rounded-2xl bg-white border border-black/5 text-sm font-semibold tracking-wider uppercase transition-colors',
                      location.pathname === link.path
                        ? 'text-accent border-accent/20 bg-[#f3eddf]/40'
                        : 'text-gray-800 hover:text-accent'
                    )}
                  >
                    {link.name}
                  </Link>
                )
              )}

              <div className="grid grid-cols-2 gap-1.5 pt-1">
                {subMenuLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      'px-4 py-3 rounded-2xl bg-white border border-black/5 text-xs font-semibold tracking-wider uppercase text-center transition-colors',
                      location.pathname === link.path
                        ? 'text-accent bg-[#f3eddf]/50'
                        : 'text-gray-700 hover:text-accent'
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  to="/book"
                  className="flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-dark text-white px-4 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase shadow-lg"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK NOW</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
