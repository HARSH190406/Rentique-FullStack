import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import api from "../api/client";
import { useAuth } from "../hooks/useAuth";
import EmptyState from "../components/common/EmptyState";
import { formatCurrency, formatDate } from "../utils/format";

const statusColors = {
  pending: "bg-yellow-500/15 text-yellow-300",
  confirmed: "bg-emerald-500/15 text-emerald-300",
  returned: "bg-blue-500/15 text-blue-300",
  cancelled: "bg-red-500/15 text-red-300",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function DashboardPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [bookingRes, profileRes] = await Promise.all([api.get("/bookings"), api.get("/users/profile")]);
        setBookings(bookingRes.data.bookings || []);
        setProfile(profileRes.data.user);
      } catch {
        toast.error("Failed to fetch dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="glass-card animate-pulse p-12">
          <div className="h-8 w-48 rounded-lg bg-white/[0.06]" />
          <div className="mt-4 h-4 w-72 rounded-lg bg-white/[0.04]" />
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-luxury-500 to-luxury-700 text-xl font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Welcome, {user?.name}</h1>
            <p className="mt-1 text-sm text-white/40">Manage your profile and booking history.</p>
            {profile && (
              <div className="mt-4 flex flex-wrap gap-6 text-sm text-white/50">
                <p><span className="font-semibold text-white/70">Email:</span> {profile.email}</p>
                <p><span className="font-semibold text-white/70">Phone:</span> {profile.phone || "Not set"}</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Bookings */}
      <div>
        <h2 className="mb-4 font-display text-xl font-semibold text-white">Booking History</h2>
        {bookings.length === 0 ? (
          <EmptyState title="No bookings yet" subtitle="Your confirmed rentals will appear here." />
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="space-y-3"
          >
            {bookings.map((booking) => (
              <motion.article
                key={booking._id}
                variants={fadeUp}
                className="glass-card-hover p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">Booking #{booking._id.slice(-6).toUpperCase()}</p>
                    <p className="mt-1 text-xs text-white/30">
                      {formatDate(booking.createdAt)} · {booking.items.length} item{booking.items.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`badge ${statusColors[booking.status] || "bg-white/10 text-white/60"}`}>
                      {booking.status}
                    </span>
                    <span className="text-lg font-bold gradient-text">{formatCurrency(booking.totalPrice)}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default DashboardPage;
