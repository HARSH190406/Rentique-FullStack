import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import api from "../api/client";
import EmptyState from "../components/common/EmptyState";
import { dayDiff, formatCurrency, formatDate } from "../utils/format";
import { HiTrash, HiCreditCard } from "react-icons/hi";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function BookingPage() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const [address, setAddress] = useState({ street: "", city: "", state: "", zipCode: "", country: "India" });

  const fetchCart = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/cart");
      setCart(data.cart || { items: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const total = useMemo(
    () =>
      (cart.items || []).reduce(
        (sum, item) => sum + item.quantity * item.clothId.pricePerDay * dayDiff(item.startDate, item.endDate),
        0
      ),
    [cart]
  );

  const checkout = async () => {
    if (!cart.items?.length) return;
    try {
      setCheckingOut(true);
      const { data } = await api.post("/bookings/checkout", {
        deliveryAddress: address,
        paymentMethod: "pay_later",
      });
      toast.success(data.message || "Booking confirmed!");
      await fetchCart();
    } catch (error) {
      toast.error(error.response?.data?.message || "Checkout failed");
    } finally {
      setCheckingOut(false);
    }
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="glass-card animate-pulse p-12 text-center">
          <div className="mx-auto h-6 w-48 rounded-lg bg-white/[0.06]" />
          <div className="mx-auto mt-4 h-4 w-72 rounded-lg bg-white/[0.04]" />
        </div>
      </section>
    );
  }

  if (!cart.items?.length) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          title="Your booking cart is empty"
          subtitle="Add outfits from product details to continue."
        />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-luxury-400">Checkout</p>
        <h1 className="section-heading mt-2">Your <span className="gradient-text">Booking</span></h1>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* ─── Cart Items ─── */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="space-y-4 lg:col-span-2"
        >
          {cart.items.map((item) => {
            const itemDays = dayDiff(item.startDate, item.endDate);
            const itemTotal = item.clothId.pricePerDay * item.quantity * itemDays;
            return (
              <motion.article
                key={item._id}
                variants={fadeUp}
                className="glass-card-hover flex gap-4 p-4"
              >
                <img
                  src={item.clothId.imageUrl}
                  alt={item.clothId.title}
                  className="h-28 w-24 flex-shrink-0 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white truncate">{item.clothId.title}</h3>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <span className="badge-purple text-[10px]">Size {item.size}</span>
                    <span className="badge-blue text-[10px]">Qty {item.quantity}</span>
                  </div>
                  <p className="mt-2 text-xs text-white/30">
                    {formatDate(item.startDate)} — {formatDate(item.endDate)} ({itemDays} day{itemDays > 1 ? "s" : ""})
                  </p>
                </div>
                <div className="text-right flex flex-col justify-between">
                  <p className="text-lg font-bold gradient-text">{formatCurrency(itemTotal)}</p>
                  <p className="text-xs text-white/20">{formatCurrency(item.clothId.pricePerDay)}/day</p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* ─── Checkout Panel ─── */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card h-fit space-y-4 p-6"
        >
          <h2 className="font-display text-xl font-bold text-white">Order Summary</h2>

          {/* Address */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/30">Delivery Address</label>
            <input className="input-luxury" placeholder="Street address" value={address.street} onChange={(e) => setAddress((p) => ({ ...p, street: e.target.value }))} />
            <div className="grid grid-cols-2 gap-3">
              <input className="input-luxury" placeholder="City" value={address.city} onChange={(e) => setAddress((p) => ({ ...p, city: e.target.value }))} />
              <input className="input-luxury" placeholder="State" value={address.state} onChange={(e) => setAddress((p) => ({ ...p, state: e.target.value }))} />
            </div>
            <input className="input-luxury" placeholder="ZIP code" value={address.zipCode} onChange={(e) => setAddress((p) => ({ ...p, zipCode: e.target.value }))} />
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

          {/* Payment Note */}
          <div className="rounded-xl bg-luxury-500/10 p-3 text-xs text-luxury-300">
            <HiCreditCard className="inline mr-2" size={14} />
            Payment: Pay Later (Razorpay available in production)
          </div>

          {/* Total */}
          <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
            <span className="text-sm text-white/50">Total</span>
            <span className="text-2xl font-bold gradient-text">{formatCurrency(total)}</span>
          </div>

          <button
            className="btn-gradient w-full justify-center"
            type="button"
            onClick={checkout}
            disabled={checkingOut}
          >
            {checkingOut ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing...
              </span>
            ) : (
              "Confirm Booking"
            )}
          </button>
        </motion.aside>
      </div>
    </section>
  );
}

export default BookingPage;
