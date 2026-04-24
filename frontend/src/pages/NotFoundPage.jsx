import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="font-display text-8xl font-bold gradient-text">404</h1>
        <p className="mt-4 font-display text-2xl font-semibold text-white">Page not found</p>
        <p className="mt-2 text-white/40">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-gradient mt-8 inline-flex">
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}

export default NotFoundPage;
