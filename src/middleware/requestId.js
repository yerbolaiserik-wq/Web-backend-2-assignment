const crypto = require('node:crypto');

// Gives every request a unique id and returns it.
function requestId(req, res, next) {
  req.id = crypto.randomUUID();
  res.set('X-Request-Id', req.id);
  next();
}

module.exports = requestId;
