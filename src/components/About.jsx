import { useEffect, useRef, useState } from 'react';
import {
  MapPin, Phone, Mail, Shield, Award, Leaf, Clock, ChevronLeft
} from 'lucide-react';

const FEATURES = [
  { icon: Shield, title: 'جودة موثّقة',      desc: 'كل منتجاتنا تخضع لفحوصات جودة صارمة وفق المعايير الدولية.' },
  { icon: Leaf,   title: 'مكوّنات طبيعية',   desc: 'نستخدم أجود المكوّنات الطبيعية الخالية من المواد الضارة.' },
  { icon: Clock,  title: 'طزاجة مستمرة',     desc: 'سلسلة تبريد متكاملة تضمن وصول المنتج طازجاً إلى يديك.' },
  { icon: Award,  title: 'خبرة أكثر من 20 عاماً', desc: 'أكثر من عقدين في صناعة وتوزيع أجود المنتجات الغذائية.' },
];

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.15 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

export default function About({ company }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* BG decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-dark-900" />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gold/4 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gold/4 rounded-full blur-[80px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className={`text-center mb-16 transition-all duration-700
                        ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="section-divider mb-4" />
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">من نحن</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            قصتنا مع <span className="gradient-text">التميّز</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            {company?.description}
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">

          {/* Left: Features grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {FEATURES.map((feat, i) => (
              <div
                key={feat.title}
                className={`glass rounded-2xl p-5 group hover:border-gold/40
                            transition-all duration-500 cursor-default
                            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 120 + 200}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center
                                justify-center mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                  <feat.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-white font-bold text-sm mb-2">{feat.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>

          {/* Right: Contact + Map CTA */}
          <div
            className={`space-y-6 transition-all duration-700
                        ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            style={{ transitionDelay: '400ms' }}
          >
            {/* Info cards */}
            {[
              { icon: Phone, label: 'هاتف',   value: company?.phone,   href: `tel:${company?.phone}` },
              { icon: Mail,  label: 'البريد',  value: company?.email,   href: `mailto:${company?.email}` },
              { icon: MapPin, label: 'العنوان', value: company?.address, href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4 glass rounded-2xl p-4 group">
                <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center
                                justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-500 text-xs mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-white font-medium text-sm hover:text-gold transition-colors truncate block">
                      {value}
                    </a>
                  ) : (
                    <p className="text-white font-medium text-sm">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Google Maps CTA */}
            <a
              href={company?.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              id="google-maps-btn"
              className="group flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl
                         btn-gold text-dark-900 font-bold text-base shadow-gold
                         hover:shadow-gold-lg transition-all duration-300"
            >
              <MapPin className="w-5 h-5 group-hover:scale-125 transition-transform duration-300" />
              <span>موقعنا على خرائط جوجل</span>
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
            </a>

            {/* Decorative stats strip */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { n: '20+', l: 'عاماً من الخبرة' },
                { n: '50+', l: 'صنف غذائي' },
                { n: '100%', l: 'طبيعي' },
              ].map(({ n, l }) => (
                <div key={l} className="glass rounded-xl p-3 text-center border border-gold/10">
                  <div className="gradient-text text-lg font-black">{n}</div>
                  <div className="text-gray-500 text-xs mt-0.5 leading-tight">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
