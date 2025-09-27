const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('uploads'));

// Routes
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const userRoutes = require('./routes/users');
const paymentRoutes = require('./routes/payments');

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/users', userRoutes);
app.use('/api/payments', paymentRoutes);

// MongoDB Connection (clean version 🚀)
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/project-marketplace')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// After MongoDB connection in server.js
mongoose.connection.once('open', async () => {
  console.log('MongoDB Connected');
  
  // Create admin user if doesn't exist
  try {
    const User = require('./models/User');
    const adminExists = await User.findOne({ email: 'admin@devmarket.com.np' });
    if (!adminExists) {
      const adminUser = new User({
        name: 'System Administrator',
        email: 'admin@devmarket.com.np',
        password: 'admin123',
        role: 'admin'
      });
      await adminUser.save();
      console.log('✅ Default admin user created');
    }
  } catch (error) {
    console.error('Error creating admin user:', error);
  }
});