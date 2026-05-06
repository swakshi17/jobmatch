const path = require('path');

process.env.UPLOADS_DIR = process.env.UPLOADS_DIR || path.join('/tmp', 'uploads');

const { app, connectDB } = require('../backend/server');

let connected = false;
let connectPromise = null;

module.exports = async (req, res) => {
  if (!connected) {
    if (!connectPromise) {
      connectPromise = connectDB()
        .then(() => {
          connected = true;
        })
        .catch((err) => {
          connectPromise = null;
          throw err;
        });
    }

    try {
      await connectPromise;
    } catch (err) {
      console.error('MongoDB connection failed:', err);
      return res.status(500).json({ msg: 'Database connection failed' });
    }
  }

  return app(req, res);
};
