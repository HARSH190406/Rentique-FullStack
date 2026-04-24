import { motion } from "framer-motion";
import { HiOutlineSearch } from "react-icons/hi";

function EmptyState({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="glass-card py-20 px-8 text-center"
    >
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-luxury-500/20 to-cyan-500/10">
        <HiOutlineSearch size={32} className="text-luxury-400" />
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-white/40">{subtitle}</p>
    </motion.div>
  );
}

export default EmptyState;
