import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Sparkles, Star, Award } from 'lucide-react';

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size:  Math.random() * 6 + 2,
  left:  Math.random() * 100,
  delay: Math.random() * 8,
  duration: Math.random() * 10 + 8,
}));

export default function Hero({ company }) {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg"
    >
      {/* Animated grid */}
      <div className="absolute inset-0 hero-grid opacity-40" />

      {/* Radial glow blobs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/8 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-gold/6 rounded-full blur-[80px] animate-pulse delay-300" />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width:  `${p.size}px`,
            height: `${p.size}px`,
            left:   `${p.left}%`,
            bottom: '-20px',
            animationDuration:  `${p.duration}s`,
            animationDelay:     `${p.delay}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold/30
                      text-gold text-sm font-medium mb-8 transition-all duration-700
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <Sparkles className="w-4 h-4" />
          <span>منتجات غذائية فاخرة • جودة معتمدة</span>
          <Sparkles className="w-4 h-4" />
        </div>

        {/* Main heading */}
        <h1
          className={`hero-title text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6
                      transition-all duration-700 delay-100
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-white block mb-2">أهلاً بكم في</span>
          <span className="gradient-text glow-gold block">{company?.name}</span>
        </h1>

        {/* Tagline */}
        <p
          className={`text-xl sm:text-2xl font-semibold text-gold/90 mb-4 tracking-wide
                      transition-all duration-700 delay-200
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {company?.tagline}
        </p>

        {/* Description */}
        <p
          className={`text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed
                      transition-all duration-700 delay-300
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          نُقدّم لكم أجود المنتجات الغذائية المُعدّة بعناية فائقة ووفق أعلى معايير الجودة العالمية
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16
                      transition-all duration-700 delay-400
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <button
            onClick={scrollToProducts}
            id="hero-cta-products"
            className="btn-gold px-8 py-4 rounded-2xl text-dark-900 font-bold text-lg
                       shadow-gold hover:shadow-gold-lg flex items-center gap-2 group"
          >
            <Star className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            اكتشف منتجاتنا
          </button>
          <button
            onClick={scrollToAbout}
            id="hero-cta-about"
            className="px-8 py-4 rounded-2xl border border-gold/40 text-gold font-bold text-lg
                       hover:bg-gold/10 hover:border-gold/70 transition-all duration-300
                       flex items-center gap-2"
          >
            <Award className="w-5 h-5" />
            تعرّف علينا
          </button>
        </div>

        {/* Stats row */}
        <div
          className={`grid grid-cols-3 gap-4 max-w-lg mx-auto
                      transition-all duration-700 delay-500
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {[
            { value: '+20', label: 'سنة خبرة' },
            { value: '+50', label: 'منتج فاخر' },
            { value: '+10k', label: 'عميل سعيد' },
          ].map((stat) => (
            <div key={stat.label} className="stat-card rounded-2xl p-4 text-center">
              <div className="gradient-text text-2xl font-black">{stat.value}</div>
              <div className="text-gray-400 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        aria-label="Scroll down"
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1
                    text-gold/60 hover:text-gold transition-all duration-300
                    ${visible ? 'opacity-100' : 'opacity-0'}`}
      >
        <span className="text-xs font-medium">للأسفل</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
}
