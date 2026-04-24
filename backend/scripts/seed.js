import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
import dotenv from "dotenv";
import User from "../models/User.js";
import Cloth from "../models/Cloth.js";
import Booking from "../models/Booking.js";
import connectDB from "../config/db.js";

dotenv.config();

// Sample Data
const sampleUsers = [
  {
    name: "Admin User",
    email: "admin@clothrental.com",
    password: "admin123456",
    role: "admin",
    phone: "9999999999",
    address: {
      street: "123 Admin Lane",
      city: "Admin City",
      state: "AS",
      zipCode: "110001",
      country: "India",
    },
  },
  {
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    role: "user",
    phone: "9876543210",
    address: {
      street: "456 User Street",
      city: "Mumbai",
      state: "MH",
      zipCode: "400001",
      country: "India",
    },
  },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    password: "password123",
    role: "user",
    phone: "9123456789",
    address: {
      street: "789 Customer Ave",
      city: "Delhi",
      state: "DL",
      zipCode: "110001",
      country: "India",
    },
  },
  {
    name: "Alice Johnson",
    email: "alice@example.com",
    password: "password123",
    role: "user",
    phone: "9987654321",
  },
  {
    name: "Bob Wilson",
    email: "bob@example.com",
    password: "password123",
    role: "user",
    phone: "9234567890",
  },
];

const sampleClothes = [
  {
    title: "Women's Royal Bridal Lehenga",
    description: "Premium bridal lehenga with intricate embroidery for grand wedding functions.",
    category: "wedding",
    pricePerDay: 3200,
    imageUrl: "https://images.pexels.com/photos/29370686/pexels-photo-29370686.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 2 },
      { size: "S", stock: 4 },
      { size: "M", stock: 4 },
      { size: "L", stock: 2 },
    ],
    brand: "Zari Couture",
    color: "Maroon Gold",
    material: "Silk Brocade",
  },
  {
    title: "Women's Designer Wedding Saree",
    description: "Traditional saree drape styled for wedding ceremonies and receptions.",
    category: "wedding",
    pricePerDay: 2200,
    imageUrl: "https://images.pexels.com/photos/29133464/pexels-photo-29133464.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 3 },
      { size: "S", stock: 5 },
      { size: "M", stock: 5 },
    ],
    brand: "Riwaayat Studio",
    color: "Rose Pink",
    material: "Banarasi Silk",
  },
  {
    title: "Men's Wedding Kurta Set",
    description: "Elegant embroidered kurta-pajama for sangeet, haldi, and wedding events.",
    category: "wedding",
    pricePerDay: 1800,
    imageUrl: "https://source.unsplash.com/sLRFg-VC2FY/1200x1600",
    sizes: [
      { size: "XS", stock: 2 },
      { size: "S", stock: 3 },
      { size: "M", stock: 5 },
      { size: "L", stock: 4 },
      { size: "XL", stock: 3 },
    ],
    brand: "Noor Ethnic",
    color: "Royal Blue",
    material: "Cotton Silk",
  },
  {
    title: "Women's Rajputi Poshak Set",
    description: "Rajasthani-inspired Rajputi poshak with festive detailing and rich color palette.",
    category: "wedding",
    pricePerDay: 1900,
    imageUrl: "https://images.pexels.com/photos/30889654/pexels-photo-30889654.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 2 },
      { size: "S", stock: 3 },
      { size: "M", stock: 4 },
      { size: "L", stock: 2 },
    ],
    brand: "Rajgharana Roots",
    color: "Red Green",
    material: "Georgette Silk",
  },
  {
    title: "Women's Sequin Party Gown",
    description: "High-shine party gown for cocktail nights and festive celebrations.",
    category: "party",
    pricePerDay: 1700,
    imageUrl: "https://images.pexels.com/photos/13330459/pexels-photo-13330459.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 3 },
      { size: "S", stock: 4 },
      { size: "M", stock: 5 },
      { size: "L", stock: 3 },
    ],
    brand: "Night Muse",
    color: "Silver Black",
    material: "Sequined Mesh",
  },
  {
    title: "Women's Emerald Party Dress",
    description: "Refined evening party wear with a sleek silhouette and luxe finish.",
    category: "party",
    pricePerDay: 1500,
    imageUrl: "https://images.pexels.com/photos/13577766/pexels-photo-13577766.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 2 },
      { size: "S", stock: 5 },
      { size: "M", stock: 5 },
      { size: "L", stock: 3 },
    ],
    brand: "Velvet Hour",
    color: "Emerald Green",
    material: "Satin Blend",
  },
  {
    title: "Men's Party Blazer Look",
    description: "Stylish party-ready blazer look for men, ideal for evening functions.",
    category: "party",
    pricePerDay: 1600,
    imageUrl: "https://images.pexels.com/photos/9405396/pexels-photo-9405396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "S", stock: 2 },
      { size: "M", stock: 4 },
      { size: "L", stock: 4 },
      { size: "XL", stock: 3 },
    ],
    brand: "Afterdark Menswear",
    color: "Olive Black",
    material: "Poly Wool",
  },
  {
    title: "Women's Casual Denim Jacket",
    description: "Classic denim layering piece for day-out and casual styling.",
    category: "casual",
    pricePerDay: 600,
    imageUrl: "https://images.pexels.com/photos/2475263/pexels-photo-2475263.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 4 },
      { size: "S", stock: 6 },
      { size: "M", stock: 6 },
      { size: "L", stock: 4 },
    ],
    brand: "Street Loom",
    color: "Denim Blue",
    material: "Denim",
  },
  {
    title: "Men's Casual Denim Layer",
    description: "Relaxed casual menswear look with denim and street-style comfort.",
    category: "casual",
    pricePerDay: 650,
    imageUrl: "https://images.pexels.com/photos/5721276/pexels-photo-5721276.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "S", stock: 3 },
      { size: "M", stock: 5 },
      { size: "L", stock: 5 },
      { size: "XL", stock: 3 },
    ],
    brand: "Urban Native",
    color: "Blue Orange",
    material: "Denim Cotton",
  },
  {
    title: "Women's Casual City Dress",
    description: "Modern smart-casual dress perfect for brunch and day events.",
    category: "casual",
    pricePerDay: 700,
    imageUrl: "https://images.pexels.com/photos/16478894/pexels-photo-16478894.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 3 },
      { size: "S", stock: 5 },
      { size: "M", stock: 5 },
      { size: "L", stock: 3 },
    ],
    brand: "Mode City",
    color: "Blue",
    material: "Crepe",
  },
  {
    title: "Men's Formal Black Suit",
    description: "Classic formal suit look for receptions, engagement parties, and events.",
    category: "formal",
    pricePerDay: 2100,
    imageUrl: "https://images.pexels.com/photos/17953311/pexels-photo-17953311.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "S", stock: 2 },
      { size: "M", stock: 4 },
      { size: "L", stock: 4 },
      { size: "XL", stock: 3 },
      { size: "XXL", stock: 2 },
    ],
    brand: "Monarch Tailoring",
    color: "Black",
    material: "Poly Viscose",
  },
  {
    title: "Women's Formal Evening Gown",
    description: "Elegant formal gown with premium finish for black-tie functions.",
    category: "formal",
    pricePerDay: 2300,
    imageUrl: "https://images.pexels.com/photos/18332276/pexels-photo-18332276.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 2 },
      { size: "S", stock: 4 },
      { size: "M", stock: 4 },
      { size: "L", stock: 3 },
    ],
    brand: "Aster Luxe",
    color: "Deep Purple",
    material: "Satin",
  },
  {
    title: "Women's Traditional Rajasthani Saree",
    description: "Vibrant traditional attire inspired by authentic Rajasthani styling.",
    category: "traditional",
    pricePerDay: 1400,
    imageUrl: "https://images.pexels.com/photos/30889618/pexels-photo-30889618.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "XS", stock: 3 },
      { size: "S", stock: 5 },
      { size: "M", stock: 5 },
      { size: "L", stock: 3 },
    ],
    brand: "Parampara Edit",
    color: "Yellow Red",
    material: "Cotton Silk",
  },
  {
    title: "Men's Traditional Rajputi Angrakha",
    description: "Statement traditional Rajputi-style ceremonial outfit for festive occasions.",
    category: "traditional",
    pricePerDay: 1700,
    imageUrl: "https://images.pexels.com/photos/20026379/pexels-photo-20026379.jpeg?auto=compress&cs=tinysrgb&w=1200",
    sizes: [
      { size: "S", stock: 2 },
      { size: "M", stock: 4 },
      { size: "L", stock: 4 },
      { size: "XL", stock: 3 },
      { size: "XXL", stock: 2 },
    ],
    brand: "Raj Darbar",
    color: "Red Saffron",
    material: "Silk Blend",
  },
  {
    title: "Men's Festive Kurta with Jacket",
    description: "Premium festive kurta-jacket combination for traditional events.",
    category: "wedding",
    pricePerDay: 2000,
    imageUrl: "https://source.unsplash.com/01dr7FTdJ6c/1200x1600",
    sizes: [
      { size: "XS", stock: 1 },
      { size: "S", stock: 3 },
      { size: "M", stock: 4 },
      { size: "L", stock: 4 },
      { size: "XL", stock: 3 },
    ],
    brand: "Sher Heritage",
    color: "Lilac Gold",
    material: "Jacquard",
  },
];

const seedDatabase = async () => {
  try {
    console.log("🌱 Starting database seeding...");

    // Connect to database
    await connectDB();
    console.log("✅ Connected to database");

    // Clear existing data
    await User.deleteMany({});
    await Cloth.deleteMany({});
    await Booking.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Seed Users
    const hashedUsers = await Promise.all(
      sampleUsers.map(async (user) => {
        const salt = await bcryptjs.genSalt(10);
        return {
          ...user,
          password: await bcryptjs.hash(user.password, salt),
        };
      })
    );

    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`👥 Created ${createdUsers.length} users`);

    // Seed Clothes
    const createdClothes = await Cloth.insertMany(sampleClothes);
    console.log(`👗 Created ${createdClothes.length} cloth items`);

    // Seed Sample Bookings
    const sampleBookings = [
      {
        userId: createdUsers[1]._id, // John Doe
        items: [
          {
            clothId: createdClothes[0]._id, // Red Wedding Saree
            size: "M",
            startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            endDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000), // 9 days from now
            quantity: 1,
            pricePerDay: 2500,
            totalPrice: 5000,
          },
        ],
        totalPrice: 5000,
        status: "confirmed",
        paymentStatus: "completed",
        deliveryAddress: createdUsers[1].address,
      },
      {
        userId: createdUsers[2]._id, // Jane Smith
        items: [
          {
            clothId: createdClothes[1]._id, // Blue Party Gown
            size: "S",
            startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000),
            quantity: 1,
            pricePerDay: 1500,
            totalPrice: 3000,
          },
        ],
        totalPrice: 3000,
        status: "confirmed",
        paymentStatus: "completed",
        deliveryAddress: createdUsers[2].address,
      },
    ];

    const createdBookings = await Booking.insertMany(sampleBookings);
    console.log(`📅 Created ${createdBookings.length} sample bookings`);

    console.log(`
╔════════════════════════════════════════════╗
║   🎉 Database Seeding Complete! 🎉        ║
╠════════════════════════════════════════════╣
║   📊 Users:       ${createdUsers.length}                         ║
║   👗 Clothes:     ${createdClothes.length}                         ║
║   📅 Bookings:    ${createdBookings.length}                         ║
╠════════════════════════════════════════════╣
║   Test Credentials:                        ║
║   Admin: admin@clothrental.com             ║
║   Password: admin123456                    ║
║   User: john@example.com                   ║
║   Password: password123                    ║
╚════════════════════════════════════════════╝
    `);

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding Error:", error);
    process.exit(1);
  }
};

// Run seed function
seedDatabase();
