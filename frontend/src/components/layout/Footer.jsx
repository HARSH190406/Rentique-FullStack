import { Link } from "react-router-dom";
import { HiOutlineMail } from "react-icons/hi";
import { FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/[0.06] bg-[#020010]">
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-500/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-luxury-500 to-luxury-700">
                <span className="text-lg font-bold text-white">R</span>
              </div>
              <span className="font-display text-xl font-bold text-white">
                Rent<span className="gradient-text">ique</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/40">
              Premium designer clothing rentals for every occasion. Look extraordinary without the extraordinary price tag.
            </p>
            <div className="mt-6 flex gap-3">
              {[FaInstagram, FaTwitter, FaPinterestP].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-white/40 transition-all duration-300 hover:border-luxury-500/30 hover:bg-luxury-500/10 hover:text-luxury-400"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">Explore</h4>
            <ul className="space-y-3">
              {[
                ["Browse Collection", "/explore"],
                ["Wedding Wear", "/explore?category=wedding"],
                ["Party Collection", "/explore?category=party"],
                ["Casual Styles", "/explore?category=casual"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-sm text-white/30 transition hover:text-white/70">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">Company</h4>
            <ul className="space-y-3">
              {["About Us", "Careers", "How It Works", "Sustainability"].map((label) => (
                <li key={label}>
                  <span className="text-sm text-white/30 transition cursor-default hover:text-white/70">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">Stay Updated</h4>
            <p className="text-sm text-white/30">Get notified about new arrivals and exclusive drops.</p>
            <div className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 pl-10 pr-3 text-sm text-white placeholder-white/20 outline-none transition focus:border-luxury-500/50"
                />
              </div>
              <button type="button" className="rounded-xl bg-gradient-to-r from-luxury-600 to-luxury-500 px-4 py-2.5 text-sm font-semibold text-white hover:from-luxury-500 hover:to-luxury-400 transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.04] pt-8 text-xs text-white/20 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Rentique. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="cursor-default hover:text-white/40 transition">Privacy Policy</span>
            <span className="cursor-default hover:text-white/40 transition">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
