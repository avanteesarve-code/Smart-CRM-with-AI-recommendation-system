import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "../config/db.js";
import { Lead } from "../models/Lead.js";
import { User } from "../models/User.js";

const sampleLeads = [
  {
    name: "Ava Wilson",
    email: "ava.wilson@example.com",
    budget: 85,
    interest: 78,
    engagement: 90,
    risk_level: "medium",
    status: "new"
  },
  {
    name: "Ethan Brooks",
    email: "ethan.brooks@example.com",
    budget: 60,
    interest: 65,
    engagement: 70,
    risk_level: "low",
    status: "contacted"
  },
  {
    name: "Mia Carter",
    email: "mia.carter@example.com",
    budget: 92,
    interest: 88,
    engagement: 81,
    risk_level: "high",
    status: "converted"
  }
];

async function seed() {
  await connectDatabase();

  await Promise.all([Lead.deleteMany({}), User.deleteMany({})]);

  const passwordHash = await bcrypt.hash("Password123!", 10);
  await User.create({
    name: "Admin User",
    email: "admin@smartcrm.ai",
    passwordHash
  });

  await Lead.insertMany(sampleLeads);
  console.log("Seed data inserted successfully.");
}

seed()
  .catch((error) => {
    console.error("Failed to seed database", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
