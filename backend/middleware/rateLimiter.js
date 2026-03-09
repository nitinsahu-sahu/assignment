const rateLimit = require('express-rate-limit');
const redis = require('../config/redis');

exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: 'Too many attempts, please try again later',
  store: redis
});