import { useEffect, useState } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';
import ThemeToggle from './ThemeToggle';

const sections = [
  'home',
  'about',
  'skills',
  'projects',
  // 'experience',
  // 'services',
  // 'testimonials',
  'contact',
];

const Navbar = ({ theme, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [isClickScrolling, setIsClickScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);

      if (isClickScrolling) return;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (!el) continue;

        const rect = el.getBoundingClientRect();

        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive((prev) => {
            if (prev !== section) {
              window.history.replaceState(null, '', `#${section}`);
              return section;
            }
            return prev;
          });
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isClickScrolling]);

  const handleNavigation = (section, closeMenu = false) => {
    if (closeMenu) setMenuOpen(false);

    setIsClickScrolling(true);
    setActive(section);

    // Update URL hash
    window.history.pushState(null, '', `#${section}`);

    document.getElementById(section)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    setTimeout(() => {
      setIsClickScrolling(false);
    }, 1000);
  };

  const navBgClass = scrolled
    ? theme === 'dark'
      ? 'bg-black/70 ring-1 ring-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.15)]'
      : 'bg-white/80 ring-1 ring-black/10 shadow-[0_8px_24px_rgba(0,0,0,0.08)]'
    : 'bg-transparent';

  return (
    <header className="fixed top-5 w-full z-50 px-6 transition-all duration-500">
      <nav className="max-w-6xl mx-auto">
        <div className="relative z-[999]">
          {scrolled && (
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-blue-500/5 opacity-20"></div>
          )}

          <div
            className={`relative rounded-full transition-[background-color,box-shadow] duration-300 ${navBgClass}`}
          >
            <div className="px-5 py-2.5 flex items-center justify-between">
              {/* Logo "AB" */}

              <a href="#home" className="cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.22)] hover:scale-105 transition duration-300">
                  <span className="text-white font-bold text-base">AB</span>
                </div>
              </a>

              {/* Navbar DesktopNav Center Section */}

              <DesktopNav
                sections={sections}
                active={active}
                theme={theme}
                handleNavigation={handleNavigation}
              />

              {/* Navbar Right Section */}

              <div className="flex items-center gap-6">
                {/* Hire Me */}

                <a
                  href="#contact"
                  className="hidden md:block px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold shadow-[0_0_15px_rgba(99,102,241,0.25)] hover:scale-105 hover:shadow-[0_0_22px_rgba(99,102,241,0.35)] transition-all duration-300"
                >
                  Hire Me
                </a>

                {/* Toggle Button */}

                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                <button
                  className={`lg:hidden text-3xl ${
                    theme === 'dark' ? 'text-white' : 'text-black'
                  }`}
                  onClick={() => setMenuOpen((prev) => !prev)}
                >
                  {menuOpen ? <HiX /> : <HiMenuAlt3 />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Nev Menu */}

          <div>
            <MobileNav
              menuOpen={menuOpen}
              sections={sections}
              active={active}
              theme={theme}
              handleNavigation={handleNavigation}
            />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
