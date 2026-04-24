import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { formatCurrency } from "../../utils/format";
import { HiArrowRight } from "react-icons/hi";

const genderBadgeClass = {
  men: "badge-men",
  women: "badge-women",
  unisex: "badge-unisex",
};

function ProductCard({ cloth }) {
  return (
    <motion.article
      className="glass-card-hover group overflow-hidden"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={cloth.imageUrl}
          alt={cloth.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-transparent opacity-60" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="badge-purple capitalize">{cloth.category}</span>
          {cloth.gender && (
            <span className={genderBadgeClass[cloth.gender] || "badge-unisex"}>
              {cloth.gender}
            </span>
          )}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-luxury-900/40 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
          <Link
            to={`/products/${cloth._id}`}
            className="btn-gradient flex items-center gap-2 scale-90 group-hover:scale-100 transition-transform duration-300"
          >
            View Details
            <HiArrowRight />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-base font-semibold text-white truncate">{cloth.title}</h3>
        <p className="mt-1.5 text-sm text-white/30 line-clamp-2">{cloth.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-xl font-bold gradient-text">{formatCurrency(cloth.pricePerDay)}</span>
            <span className="ml-1 text-xs text-white/30">/day</span>
          </div>
          <Link
            to={`/products/${cloth._id}`}
            className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/60 transition-all hover:bg-luxury-500/20 hover:text-luxury-300"
          >
            Rent Now
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default ProductCard;
