import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import api from "../api/client";
import { formatCurrency, formatDate } from "../utils/format";
import { HiPlus, HiTrash, HiCheckCircle, HiUsers, HiShoppingBag, HiCurrencyRupee, HiCollection } from "react-icons/hi";

const blankCloth = {
  title: "",
  description: "",
  category: "wedding",
  gender: "unisex",
  pricePerDay: "",
  imageUrl: "",
  sizesJson: '[{"size":"M","stock":3}]',
};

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

function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [clothes, setClothes] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(blankCloth);
  const [creating, setCreating] = useState(false);

  const loadData = async () => {
    try {
      const [statsRes, clothesRes, bookingsRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/clothes"),
        api.get("/bookings/admin/all"),
      ]);
      setStats(statsRes.data.stats);
      setClothes(clothesRes.data.clothes || []);
      setBookings(bookingsRes.data.bookings || []);
    } catch {
      toast.error("Failed to load admin data");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createCloth = async (e) => {
    e.preventDefault();
    try {
      setCreating(true);
      await api.post("/clothes", {
        title: form.title,
        description: form.description,
        category: form.category,
        gender: form.gender,
        pricePerDay: Number(form.pricePerDay),
        imageUrl: form.imageUrl,
        sizes: JSON.parse(form.sizesJson),
      });
      toast.success("Cloth item created");
      setForm(blankCloth);
      loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not create cloth");
    } finally {
      setCreating(false);
    }
  };

  const deleteCloth = async (clothId) => {
    try {
      await api.delete(`/clothes/${clothId}`);
      toast.success("Cloth item deleted");
      loadData();
    } catch {
      toast.error("Delete failed");
    }
  };

  const markReturned = async (bookingId) => {
    try {
      await api.put(`/bookings/${bookingId}/status`, { status: "returned" });
      toast.success("Booking marked as returned");
      loadData();
    } catch {
      toast.error("Status update failed");
    }
  };

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers || 0, icon: HiUsers, color: "from-blue-500/20 to-blue-600/5" },
    { label: "Total Bookings", value: stats?.totalBookings || 0, icon: HiShoppingBag, color: "from-purple-500/20 to-purple-600/5" },
    { label: "Revenue", value: formatCurrency(stats?.totalRevenue || 0), icon: HiCurrencyRupee, color: "from-emerald-500/20 to-emerald-600/5" },
    { label: "Active Clothes", value: stats?.totalClothes || 0, icon: HiCollection, color: "from-amber-500/20 to-amber-600/5" },
  ];

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-luxury-400">Management</p>
        <h1 className="section-heading mt-2">Admin <span className="gradient-text">Dashboard</span></h1>
      </motion.div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-5"
            >
              <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${color}`}>
                <Icon size={20} className="text-white/70" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/30">{label}</p>
              <p className="mt-1 text-2xl font-bold text-white">{value}</p>
            </motion.div>
          ))}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Add New Cloth Form */}
        <motion.form
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card space-y-4 p-6"
          onSubmit={createCloth}
        >
          <h2 className="font-display text-xl font-bold text-white">Add New Cloth</h2>

          <input className="input-luxury" placeholder="Title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} required />

          <textarea className="input-luxury min-h-[80px] resize-none" placeholder="Description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} required />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-white/30">Category</label>
              <select className="input-luxury" value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}>
                <option value="wedding" className="bg-dark-900">Wedding</option>
                <option value="party" className="bg-dark-900">Party</option>
                <option value="casual" className="bg-dark-900">Casual</option>
                <option value="formal" className="bg-dark-900">Formal</option>
                <option value="traditional" className="bg-dark-900">Traditional</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-white/30">Gender</label>
              <select className="input-luxury" value={form.gender} onChange={(e) => setForm((p) => ({ ...p, gender: e.target.value }))}>
                <option value="men" className="bg-dark-900">Men</option>
                <option value="women" className="bg-dark-900">Women</option>
                <option value="unisex" className="bg-dark-900">Unisex</option>
              </select>
            </div>
          </div>

          <input className="input-luxury" type="number" placeholder="Price per day (₹)" value={form.pricePerDay} onChange={(e) => setForm((p) => ({ ...p, pricePerDay: e.target.value }))} required />

          <input className="input-luxury" placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} required />

          <textarea className="input-luxury min-h-[60px] resize-none font-mono text-xs" placeholder='Sizes JSON e.g. [{"size":"M","stock":3}]' value={form.sizesJson} onChange={(e) => setForm((p) => ({ ...p, sizesJson: e.target.value }))} required />

          <button className="btn-gradient w-full justify-center" type="submit" disabled={creating}>
            {creating ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                Creating...
              </span>
            ) : (
              <span className="flex items-center gap-2"><HiPlus size={18} /> Create Cloth</span>
            )}
          </button>
        </motion.form>

        {/* Manage Inventory */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h2 className="mb-4 font-display text-xl font-bold text-white">Manage Inventory</h2>
          <div className="max-h-[500px] space-y-2 overflow-auto pr-2">
            {clothes.length === 0 ? (
              <p className="py-8 text-center text-sm text-white/30">No items in inventory yet.</p>
            ) : (
              clothes.map((cloth) => (
                <article
                  key={cloth._id}
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 transition hover:border-white/[0.1] hover:bg-white/[0.04]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={cloth.imageUrl} alt={cloth.title} className="h-12 w-12 flex-shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="font-semibold text-white truncate">{cloth.title}</p>
                      <p className="text-xs text-white/30">
                        {formatCurrency(cloth.pricePerDay)}/day · {cloth.category}
                        {cloth.gender ? ` · ${cloth.gender}` : ""}
                      </p>
                    </div>
                  </div>
                  <button
                    className="ml-3 flex-shrink-0 rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-400 transition hover:bg-red-500/20"
                    type="button"
                    onClick={() => deleteCloth(cloth._id)}
                  >
                    <HiTrash size={16} />
                  </button>
                </article>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Manage Bookings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6"
      >
        <h2 className="mb-4 font-display text-xl font-bold text-white">Manage Bookings</h2>
        {bookings.length === 0 ? (
          <p className="py-8 text-center text-sm text-white/30">No bookings yet.</p>
        ) : (
          <div className="space-y-2">
            {bookings.map((booking) => (
              <article
                key={booking._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition hover:border-white/[0.1]"
              >
                <div>
                  <p className="font-semibold text-white">
                    #{booking._id.slice(-6).toUpperCase()} · {booking.userId?.name || "User"}
                  </p>
                  <p className="mt-1 text-xs text-white/30">
                    {booking.items.length} item(s) · {formatCurrency(booking.totalPrice)} · {formatDate(booking.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${statusColors[booking.status] || "bg-white/10 text-white/60"}`}>
                    {booking.status}
                  </span>
                  {booking.status !== "returned" && booking.status !== "cancelled" && (
                    <button
                      className="flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/20"
                      type="button"
                      onClick={() => markReturned(booking._id)}
                    >
                      <HiCheckCircle size={14} /> Mark Returned
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}

export default AdminDashboardPage;
