const mongoose = require('mongoose');

const dbURI = 'mongodb://localhost/travlr';

// Connect to MongoDB
mongoose.connect(dbURI);

// Connection events
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to ' + dbURI);
});

mongoose.connection.on('error', (err) => {
  console.log('Mongoose connection error: ' + err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Graceful shutdown (Mongoose 7+ / 8+ compatible: NO callback)
const gracefulShutdown = async (msg) => {
  try {
    await mongoose.connection.close();
    console.log('Mongoose disconnected through ' + msg);
    process.exit(0);
  } catch (err) {
    console.log('Error during mongoose disconnect: ' + err);
    process.exit(1);
  }
};

// For nodemon restarts
process.once('SIGUSR2', async () => {
  await gracefulShutdown('nodemon restart');
});

// For app termination
process.on('SIGINT', async () => {
  await gracefulShutdown('app termination');
});

// For Heroku app termination
process.on('SIGTERM', async () => {
  await gracefulShutdown('Heroku app shutdown');
});

// Load Models
require('./trips');
require('./users'); // registers the User model