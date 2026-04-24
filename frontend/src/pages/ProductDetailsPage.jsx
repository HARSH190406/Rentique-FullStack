import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import api from "../api/client";
import { formatCurrency, dayDiff } from "../utils/format";
import { useAuth } from "../hooks/useAuth";
import { HiCheck, HiX, HiCalendar, HiShoppingBag } from "react-icons/hi";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [cloth, setCloth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [availability, setAvailability] = useState(null);
  const [booking, setBooking] = useState({ size: "M", quantity: 1, startDate: "", endDate: "" });

  useEffect(() => {
    const fetchCloth = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/clothes/${id}`);
        setCloth(data.cloth);
        setBooking((prev) => ({ ...prev, size: data.cloth.sizes?.[0]?.size || "M" }));
      } finally {
        setLoading(false);
      }
    };
    fetchCloth();
  }, [id]);

  const days = useMemo(() => {
    if (!booking.startDate || !booking.endDate) return 0;
    return dayDiff(booking.startDate, booking.endDate);
  }, [booking.startDate, booking.endDate]);

  const totalEstimate = useMemo(() => {
    if (!cloth) return 0;
    if (!days) return cloth.pricePerDay;
    return days * cloth.pricePerDay * booking.quantity;
  }, [days, cloth, booking.quantity]);

  const checkAvailability = async () => {
    if (!booking.startDate || !booking.endDate || !booking.size) {
      toast.error("Select dates and size first");
      return;
    }
    try {
      const { data } = await api.get("/cart/check-availability", {
        params: { clothId: id, size: booking.size, startDate: booking.startDate, endDate: booking.endDate, quantity: booking.quantity },
      });
      setAvailability(data.available);
      if (data.available) toast.success("Available for selected dates!");
      else toast.error("Not available in selected date range");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to check availability");
    }
  };

  const bookNow = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!booking.startDate || !booking.endDate) {
      toast.error("Please select rental dates");
      return;
    }
    try {
      const payload = {
        clothId: id,
        size: booking.size,
        quantity: Number(booking.quantity),
        startDate: booking.startDate,
        endDate: booking.endDate,
      };
      await api.post("/bookings", payload);
      toast.success("Booking confirmed!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not complete booking");
    }
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="glass-card h-[560px] animate-pulse bg-white/[0.03]" />
          <div className="glass-card p-8 animate-pulse">
            <div className="h-6 w-1/3 rounded-lg bg-white/[0.06]" />
            <div className="mt-4 h-10 w-2/3 rounded-lg bg-white/[0.04]" />
            <div className="mt-6 h-4 w-full rounded-lg bg-white/[0.03]" />
            <div className="mt-3 h-4 w-4/5 rounded-lg bg-white/[0.03]" />
          </div>
        </div>
      </section>
    );
  }

  if (!cloth) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
        <div className="glass-card p-16">
          <h2 className="text-2xl font-bold text-white">Product not found</h2>
          <p className="mt-2 text-white/40">This item may have been removed or doesn't exist.</p>
        </div>
      </section>
    );
  }

  const genderBadge = {
    men: "badge-men",
    women: "badge-women",
    unisex: "badge-unisex",
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* ─── IMAGE ─── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl"
        >
          <img
            src={cloth.imageUrl}
            alt={cloth.title}
            className="h-[560px] w-full object-cover rounded-2xl"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="badge-purple capitalize">{cloth.category}</span>
            {cloth.gender && (
              <span className={genderBadge[cloth.gender] || "badge-unisex"}>
                {cloth.gender}
              </span>
            )}
          </div>
        </motion.div>

        {/* ─── DETAILS / BOOKING CARD ─── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card p-8 h-fit"
        >
          {/* Title & Price */}
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-luxury-400">{cloth.category}</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white lg:text-4xl">{cloth.title}</h1>
          <p className="mt-4 text-sm leading-relaxed text-white/40">{cloth.description}</p>

          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl font-bold gradient-text">{formatCurrency(cloth.pricePerDay)}</span>
            <span className="text-sm text-white/30">/day</span>
          </div>

          {/* Divider */}
          <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

          {/* Size Selector (Chips) */}
          <div>
            <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-white/40">Select Size</label>
            <div className="flex flex-wrap gap-2">
              {cloth.sizes.map((item) => (
                <button
                  key={item.size}
                  type="button"
                  onClick={() => setBooking((p) => ({ ...p, size: item.size }))}
                  disabled={item.stock === 0}
                  className={`relative rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    booking.size === item.size
                      ? "border-luxury-500 bg-luxury-500/20 text-luxury-300 shadow-glow"
                      : item.stock === 0
                        ? "border-white/[0.04] bg-white/[0.02] text-white/15 cursor-not-allowed"
                        : "border-white/[0.08] bg-white/[0.03] text-white/60 hover:border-white/[0.15] hover:bg-white/[0.06]"
                  }`}
                >
                  {item.size}
                  {item.stock === 0 && (
                    <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500/60" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

          {/* Booking Panel (Airbnb-style) */}
          <div className="rounded-xl border border-white/[0.08] overflow-hidden">
            {/* Date Row */}
            <div className="grid grid-cols-2 divide-x divide-white/[0.06]">
              <div className="p-4">
                <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/30">Start Date</label>
                <div className="relative">
                  <HiCalendar className="absolute left-0 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                  <input
                    type="date"
                    className="w-full border-0 bg-transparent pl-6 text-sm text-white outline-none [color-scheme:dark]"
                    value={booking.startDate}
                    onChange={(e) => setBooking((p) => ({ ...p, startDate: e.target.value }))}
                  />
                </div>
              </div>
              <div className="p-4">
                <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/30">End Date</label>
                <div className="relative">
                  <HiCalendar className="absolute left-0 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                  <input
                    type="date"
                    className="w-full border-0 bg-transparent pl-6 text-sm text-white outline-none [color-scheme:dark]"
                    value={booking.endDate}
                    onChange={(e) => setBooking((p) => ({ ...p, endDate: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Quantity Row */}
            <div className="border-t border-white/[0.06] p-4">
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/30">Quantity</label>
              <input
                type="number"
                min="1"
                className="w-full border-0 bg-transparent text-sm text-white outline-none"
                value={booking.quantity}
                onChange={(e) => setBooking((p) => ({ ...p, quantity: Number(e.target.value) }))}
              />
            </div>
          </div>

          {/* Price Breakdown */}
          {days > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 space-y-2 rounded-xl bg-white/[0.02] p-4 text-sm"
            >
              <div className="flex justify-between text-white/40">
                <span>{formatCurrency(cloth.pricePerDay)} × {days} day{days > 1 ? "s" : ""}</span>
                <span className="text-white/60">{formatCurrency(cloth.pricePerDay * days)}</span>
              </div>
              {booking.quantity > 1 && (
                <div className="flex justify-between text-white/40">
                  <span>× {booking.quantity} items</span>
                  <span className="text-white/60">{formatCurrency(totalEstimate)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-white/[0.06] pt-2 font-semibold">
                <span className="text-white">Total</span>
                <span className="gradient-text text-lg">{formatCurrency(totalEstimate)}</span>
              </div>
            </motion.div>
          )}

          {/* Availability Status */}
          {availability !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`mt-4 flex items-center gap-2 rounded-xl p-3 text-sm font-medium ${
                availability
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {availability ? <HiCheck size={18} /> : <HiX size={18} />}
              {availability ? "Available for selected dates" : "Unavailable for selected dates"}
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="btn-outline-luxury flex-1 justify-center"
              onClick={checkAvailability}
            >
              Check Availability
            </button>
            <button
              type="button"
              className="btn-gradient flex-1 justify-center group"
              onClick={bookNow}
            >
              <HiShoppingBag className="mr-2" size={18} />
              Book Now
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
