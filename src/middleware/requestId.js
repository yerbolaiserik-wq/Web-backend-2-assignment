const crypto = require('node:crypto');

// Gives every request a unique id and returns it to the client in the X-Request-Id header.
function requestId(req, res, next) {
  req.id = crypto.randomUUID();
  res.set('X-Request-Id', req.id);
  next();
}

module.exports = requestId;
