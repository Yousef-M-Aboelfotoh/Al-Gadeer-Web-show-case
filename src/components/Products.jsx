import { useRef, useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, X, Package } from 'lucide-react';
import ProductCard from './ProductCard';

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.08 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

export default function Products({ products }) {
  const sectionRef    = useRef(null);
  const inView        = useInView(sectionRef);
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [activeSubCat,   setActiveSubCat]   = useState('الكل');
  const [searchQuery,    setSearchQuery]     = useState('');
  const [showFilters,    setShowFilters]     = useState(false);

  // Derive unique categories & sub-categories
  const categories = useMemo(() => {
    const cats = [...new Set(products.map((p) => p.category))];
    return ['الكل', ...cats];
  }, [products]);

  const subCategories = useMemo(() => {
    const source = activeCategory === 'الكل'
      ? products
      : products.filter((p) => p.category === activeCategory);
    const subs = [...new Set(source.map((p) => p.subCategory))];
    return ['الكل', ...subs];
  }, [products, activeCategory]);

  // Reset sub-cat when category changes
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setActiveSubCat('الكل');
  };

  // Filtered list
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat    = activeCategory === 'الكل' || p.category    === activeCategory;
      const matchSubCat = activeSubCat   === 'الكل' || p.subCategory === activeSubCat;
      const matchSearch = !searchQuery   || p.name.includes(searchQuery) ||
                          p.subCategory.includes(searchQuery) || p.category.includes(searchQuery);
      return matchCat && matchSubCat && matchSearch;
    });
  }, [products, activeCategory, activeSubCat, searchQuery]);

  const clearFilters = () => {
    setActiveCategory('الكل');
    setActiveSubCat('الكل');
    setSearchQuery('');
  };

  const hasActiveFilters = activeCategory !== 'الكل' || activeSubCat !== 'الكل' || searchQuery;

  return (
    <section id="products" ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-gold/4 rounded-full blur-[80px]" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-gold/4 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div
          className={`text-center mb-12 transition-all duration-700
                      ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="section-divider mb-4" />
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">منتجاتنا</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            تشكيلة <span className="gradient-text">متنوعة</span> من الأجود
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base leading-relaxed">
            اكتشف مجموعتنا المتنوعة من المنتجات الغذائية الفاخرة المُعدّة بأجود المكوّنات الطبيعية
          </p>
        </div>

        {/* Filter bar */}
        <div
          className={`mb-10 transition-all duration-700 delay-200
                      ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* Search + toggle */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="ابحث عن منتج..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="product-search"
                className="w-full pl-4 pr-11 py-3 rounded-xl glass border border-white/10
                           text-white placeholder-gray-500 text-sm focus:outline-none
                           focus:border-gold/50 focus:ring-2 focus:ring-gold/20 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gold"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              id="toggle-filters-btn"
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium
                          transition-all duration-300
                          ${showFilters
                            ? 'border-gold/50 bg-gold/10 text-gold'
                            : 'border-white/10 text-gray-400 hover:border-gold/30 hover:text-gold glass'}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>تصفية متقدمة</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse-gold" />
              )}
            </button>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-red-500/30
                           text-red-400 text-sm font-medium hover:bg-red-500/10 transition-all duration-300"
              >
                <X className="w-4 h-4" />
                مسح الكل
              </button>
            )}
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`cat-filter-${cat}`}
                onClick={() => handleCategoryChange(cat)}
                className={`filter-btn px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-300
                  ${activeCategory === cat
                    ? 'bg-gold text-dark-900 border-gold shadow-gold'
                    : 'glass border-white/10 text-gray-400 hover:text-gold hover:border-gold/40'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sub-category filters — shown in advanced mode OR when sub-cats exist */}
          {(showFilters || activeCategory !== 'الكل') && subCategories.length > 2 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-gray-500 text-xs font-medium self-center ml-2">النوع:</span>
              {subCategories.map((sub) => (
                <button
                  key={sub}
                  id={`subcat-filter-${sub}`}
                  onClick={() => setActiveSubCat(sub)}
                  className={`filter-btn px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-300
                    ${activeSubCat === sub
                      ? 'border-gold/70 bg-gold/15 text-gold'
                      : 'border-white/8 glass text-gray-500 hover:text-gold/80 hover:border-gold/30'}`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500 text-sm">
            عرض <span className="text-gold font-bold">{filtered.length}</span> من{' '}
            <span className="text-white font-medium">{products.length}</span> منتج
          </p>
          {activeCategory !== 'الكل' && (
            <div className="text-xs text-gold/70 font-medium px-3 py-1 rounded-full border border-gold/20 bg-gold/5">
              {activeCategory}
              {activeSubCat !== 'الكل' && ` · ${activeSubCat}`}
            </div>
          )}
        </div>

        {/* Products grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <div
                key={product.id}
                className={`transition-all duration-500
                  ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${Math.min(i * 80, 600)}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 glass rounded-3xl border border-white/5">
            <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium">لا توجد منتجات مطابقة للبحث</p>
            <p className="text-gray-600 text-sm mt-2">جرّب مصطلحاً مختلفاً أو مسح عوامل التصفية</p>
            <button
              onClick={clearFilters}
              className="mt-6 px-6 py-2 rounded-xl border border-gold/30 text-gold text-sm
                         hover:bg-gold/10 transition-all duration-300"
            >
              مسح الفلاتر
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
