/**
 * Create Admin User Script
 * 
 * Usage: node create-admin.js "Name" "email@example.com" "password123"
 */
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createAdmin = async () => {
  const args = process.argv.slice(2);
  
  if (args.length < 3) {
    console.log('\n❌ Missing arguments!');
    console.log('Usage: node create-admin.js "Name" "email@example.com" "password123"\n');
    process.exit(1);
  }

  const [name, email, password] = args;

  try {
    console.log('🌱 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected.');

    // Check if user already exists
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      console.log(`❌ User with email ${email} already exists.`);
      process.exit(1);
    }

    const admin = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: password,
      role: 'admin'
    });

    await admin.save();
    console.log(`\n🎉 Admin user created successfully!`);
    console.log(`👤 Name: ${name}`);
    console.log(`📧 Email: ${email}`);
    console.log(`🔑 Role: admin\n`);

    await mongoose.connection.close();
  } catch (err) {
    console.error('❌ Failed to create admin user:', err.message);
    process.exit(1);
  }
};

createAdmin();
