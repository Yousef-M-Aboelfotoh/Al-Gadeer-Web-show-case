import { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';

const navLinks = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'من نحن',   href: '#about' },
  { label: 'منتجاتنا', href: '#products' },
  { label: 'تواصل معنا', href: '#footer' },
];

export default function Navbar({ companyName }) {
  const [isScrolled,    setIsScrolled]    = useState(false);
  const [isMobileOpen,  setIsMobileOpen]  = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Active section detection
      const sections = ['home', 'about', 'products', 'footer'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500
          ${isScrolled
            ? 'glass-dark shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3'
            : 'bg-transparent py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <a
              href="#home"
              onClick={() => handleNavClick('#home')}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center
                                shadow-gold group-hover:shadow-gold-lg transition-all duration-300
                                group-hover:scale-110">
                  <Leaf className="w-5 h-5 text-dark-900" />
                </div>
                <div className="absolute -inset-1 bg-gold/20 rounded-xl blur opacity-0
                                group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div>
                <span className="gradient-text text-xl font-bold tracking-wide">{companyName}</span>
                <p className="text-gray-400 text-xs leading-none">للمواد الغذائية</p>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive  = activeSection === sectionId;
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`nav-link px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
                      ${isActive
                        ? 'text-gold bg-gold/10'
                        : 'text-gray-300 hover:text-gold hover:bg-gold/5'}`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <button
                onClick={() => handleNavClick('#products')}
                className="btn-gold mr-3 px-5 py-2 rounded-xl text-sm font-bold text-dark-900
                           transition-all duration-300"
              >
                اكتشف منتجاتنا
              </button>
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:text-gold
                         hover:bg-gold/10 transition-all duration-300"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out
            ${isMobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="glass-dark mt-2 mx-4 rounded-2xl p-4 space-y-1 border border-gold/10">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive  = activeSection === sectionId;
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`w-full text-right px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300
                    ${isActive
                      ? 'text-gold bg-gold/15 border border-gold/30'
                      : 'text-gray-300 hover:text-gold hover:bg-gold/10'}`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              onClick={() => handleNavClick('#products')}
              className="btn-gold w-full mt-2 py-3 rounded-xl text-sm font-bold text-dark-900"
            >
              اكتشف منتجاتنا
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}
