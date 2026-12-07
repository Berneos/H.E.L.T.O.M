const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) {
    throw new Error('DATABASE_URL não definida. Crie back/.env a partir de back/src/.env.example.');
  }
  try {
    // Mongoose 6+ no longer accepts `useNewUrlParser` / `useUnifiedTopology` here.
    // Pass the connection string only; mongoose applies sensible defaults.
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    throw err;
  }
}

module.exports = { connectDB, mongoose };
