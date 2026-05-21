import { Tag, Scale, ChevronDown, Star } from 'lucide-react';

export default function ProductCard({ product }) {
  const { name, category, subCategory, description, sizes, image, badge } = product;

  return (
    <div className="product-card glass rounded-3xl overflow-hidden border border-white/5 flex flex-col">
      {/* Image */}
      <div className="card-img-wrap relative h-52 bg-dark-700">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              `https://placehold.co/400x300/1a1a1a/D4AF37?text=${encodeURIComponent(name)}`;
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />

        {/* Badge */}
        {badge && (
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-gold text-dark-900
                          text-xs font-bold shadow-gold flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            {badge}
          </div>
        )}

        {/* Category pill */}
        <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full glass-dark text-gold
                        text-xs font-semibold border border-gold/30">
          {category}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 p-5 flex flex-col gap-3">
        <div>
          <h3 className="text-white font-bold text-lg leading-snug mb-1">{name}</h3>
          <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{description}</p>
        </div>

        {/* Sub-category */}
        <div className="flex items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-gold flex-shrink-0" />
          <span className="text-gold/80 text-xs font-medium">{subCategory}</span>
        </div>

        {/* Sizes */}
        <div className="flex items-start gap-2">
          <Scale className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-0.5" />
          <div className="flex flex-wrap gap-1.5">
            {sizes.map((size) => (
              <span
                key={size}
                className="px-2.5 py-1 rounded-lg border border-gold/20 bg-gold/5
                           text-gold/70 text-xs font-medium transition-colors duration-200
                           hover:border-gold/50 hover:bg-gold/10 hover:text-gold cursor-default"
              >
                {size}
              </span>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

        {/* Action */}
        <button
          className="w-full py-2.5 rounded-xl border border-gold/30 text-gold text-sm font-semibold
                     hover:bg-gold hover:text-dark-900 hover:border-gold transition-all duration-300
                     flex items-center justify-center gap-2 group"
        >
          <span>استفسار عن المنتج</span>
          <ChevronDown className="w-4 h-4 rotate-[-90deg] group-hover:translate-x-[-3px] transition-transform" />
        </button>
      </div>
    </div>
  );
}
