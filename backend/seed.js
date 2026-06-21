// Run this once with: node seed.js
// It creates one admin account and a handful of sample books so you have
// something to look at immediately, without typing data into MongoDB by hand.
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");
const Book = require("./models/Book");

dotenv.config();

const sampleBooks = [
  {
    title: "The Quiet Library",
    author: "Anjali Perera",
    category: "Fiction",
    price: 1450,
    stock: 12,
    description: "A gentle novel about a small-town librarian who rebuilds her life one book at a time.",
    coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
  },
  {
    title: "Atoms & Ideas",
    author: "R. Senanayake",
    category: "Non-Fiction",
    price: 1990,
    stock: 8,
    description: "An accessible tour of physics for curious readers with no science background.",
    coverImage: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500",
  },
  {
    title: "Calculus Made Clear",
    author: "M. Fernando",
    category: "Academic",
    price: 2450,
    stock: 5,
    description: "A university-level calculus textbook with worked examples for first-year students.",
    coverImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=500",
  },
  {
    title: "The Lantern Forest",
    author: "Diya Wickrema",
    category: "Children",
    price: 890,
    stock: 20,
    description: "An illustrated bedtime story about a fox who lights the forest path for lost animals.",
    coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    title: "Inkwell Heroes",
    author: "Studio Vellum",
    category: "Comics",
    price: 1250,
    stock: 15,
    description: "A graphic novel following a group of art students who discover a hidden printing press.",
    coverImage: "https://images.unsplash.com/photo-1612036782180-6f0822045d23?w=500",
  },
  {
    title: "Small Habits, Big Change",
    author: "K. Jayasuriya",
    category: "Self-Help",
    price: 1100,
    stock: 18,
    description: "Practical, low-pressure habit-building advice for people who hate self-help books.",
    coverImage: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=500",
  },
  {
    title: "Letters from the Lighthouse",
    author: "Nadeesha Silva",
    category: "Fiction",
    price: 1650,
    stock: 0,
    description: "Two strangers exchange letters across a decade, and slowly become each other's anchor.",
    coverImage: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
  },
  {
    title: "The Last Cartographer",
    author: "T. Bandara",
    category: "Biography",
    price: 1790,
    stock: 6,
    description: "The true story of the last surviving hand-map maker of colonial-era Ceylon.",
    coverImage: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=500",
  },
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected. Seeding...");

  await Book.deleteMany({});
  await Book.insertMany(sampleBooks);
  console.log(`Inserted ${sampleBooks.length} books.`);

  const adminEmail = "admin@bookhaven.com";
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "Store Admin",
      email: adminEmail,
      password: hashedPassword,
      phone: "0771234567",
      role: "admin",
    });
    console.log(`Admin created -> email: ${adminEmail}  password: Admin@123`);
  } else {
    console.log("Admin already exists, skipped.");
  }

  console.log("Seeding complete.");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
