import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? "nav-link-active !text-white" : ""}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-[#030014]/80 backdrop-blur-xl shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 z-10">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-luxury-500 to-luxury-700">
            <span className="text-lg font-bold text-white">R</span>
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Rent<span className="gradient-text">ique</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={linkClass} end>
            <span className="btn-ghost">Home</span>
          </NavLink>
          <NavLink to="/explore" className={linkClass}>
            <span className="btn-ghost">Explore</span>
          </NavLink>
          {user && (
            <NavLink to="/booking" className={linkClass}>
              <span className="btn-ghost">Booking</span>
            </NavLink>
          )}
          {user && (
            <NavLink to={user.role === "admin" ? "/admin" : "/dashboard"} className={linkClass}>
              <span className="btn-ghost">Dashboard</span>
            </NavLink>
          )}
        </div>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-3 md:flex">
          {!user ? (
            <>
              <Link to="/login" className="btn-ghost">Sign In</Link>
              <Link to="/signup" className="btn-gradient !py-2.5 !px-5">Create Account</Link>
            </>
          ) : (
            <button onClick={handleLogout} className="btn-outline-luxury !py-2.5" type="button">
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="relative z-10 rounded-lg p-2 text-white/70 transition hover:text-white md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          type="button"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiX size={24} /> : <HiOutlineMenuAlt3 size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-b border-white/[0.06] bg-[#030014]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-6 pt-2">
              <NavLink to="/" className={linkClass} end>
                <span className="block rounded-xl px-4 py-3 hover:bg-white/[0.04]">Home</span>
              </NavLink>
              <NavLink to="/explore" className={linkClass}>
                <span className="block rounded-xl px-4 py-3 hover:bg-white/[0.04]">Explore</span>
              </NavLink>
              {user && (
                <NavLink to="/booking" className={linkClass}>
                  <span className="block rounded-xl px-4 py-3 hover:bg-white/[0.04]">Booking</span>
                </NavLink>
              )}
              {user && (
                <NavLink to={user.role === "admin" ? "/admin" : "/dashboard"} className={linkClass}>
                  <span className="block rounded-xl px-4 py-3 hover:bg-white/[0.04]">Dashboard</span>
                </NavLink>
              )}
              <div className="mt-3 flex flex-col gap-2">
                {!user ? (
                  <>
                    <Link to="/login" className="btn-ghost w-full justify-center">Sign In</Link>
                    <Link to="/signup" className="btn-gradient w-full justify-center">Create Account</Link>
                  </>
                ) : (
                  <button onClick={handleLogout} className="btn-outline-luxury w-full" type="button">Logout</button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
