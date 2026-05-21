import { Leaf, Share2, Camera, Send, MessageCircle, MapPin, Phone, Mail, ChevronUp } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'الرئيسية',   href: '#home' },
  { label: 'من نحن',     href: '#about' },
  { label: 'منتجاتنا',   href: '#products' },
  { label: 'تواصل معنا', href: '#footer' },
];

const SOCIAL = [
  { icon: Share2,         label: 'فيسبوك',   key: 'facebook' },
  { icon: Camera,         label: 'إنستغرام',  key: 'instagram' },
  { icon: Send,           label: 'تويتر',     key: 'twitter' },
  { icon: MessageCircle,  label: 'واتساب',    key: 'whatsapp' },
];

export default function Footer({ company }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="relative pt-20 pb-6 overflow-hidden">
      {/* Gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-dark-900" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-64 bg-gold/5 rounded-full blur-[80px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gold flex items-center justify-center shadow-gold">
                <Leaf className="w-6 h-6 text-dark-900" />
              </div>
              <div>
                <p className="gradient-text text-xl font-black">{company?.name}</p>
                <p className="text-gray-500 text-xs">للمواد الغذائية</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              {company?.tagline} — نسعى دائماً لتقديم أفضل تجربة غذائية بمكوّنات طبيعية 100%.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {SOCIAL.map(({ icon: Icon, label, key }) => (
                <a
                  key={key}
                  href={company?.socialMedia?.[key] || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass border border-white/8 flex items-center justify-center
                             text-gray-500 hover:text-gold hover:border-gold/40 hover:bg-gold/10
                             transition-all duration-300 group"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              روابط سريعة
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-500 hover:text-gold text-sm flex items-center gap-2 group transition-colors duration-300"
                  >
                    <span className="w-0 group-hover:w-4 h-px bg-gold transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              تواصل معنا
            </h4>
            <ul className="space-y-4">
              {[
                { icon: Phone, value: company?.phone,   href: `tel:${company?.phone}` },
                { icon: Mail,  value: company?.email,   href: `mailto:${company?.email}` },
                { icon: MapPin, value: company?.address, href: null },
              ].map(({ icon: Icon, value, href }) => (
                <li key={value} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                  {href ? (
                    <a href={href} className="text-gray-500 hover:text-gold text-sm transition-colors leading-relaxed">
                      {value}
                    </a>
                  ) : (
                    <span className="text-gray-500 text-sm leading-relaxed">{value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm text-center">
            © {currentYear}{' '}
            <span className="text-gold font-medium">{company?.name}</span>{' '}
            للمواد الغذائية — جميع الحقوق محفوظة
          </p>
          <p className="text-gray-700 text-xs">
            مصنوع بـ ❤️ للعملاء العرب
          </p>
          <button
            onClick={scrollToTop}
            id="scroll-to-top-btn"
            aria-label="Scroll to top"
            className="w-9 h-9 rounded-xl glass border border-gold/20 flex items-center justify-center
                       text-gold/60 hover:text-gold hover:border-gold/50 hover:bg-gold/10
                       transition-all duration-300 group"
          >
            <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
