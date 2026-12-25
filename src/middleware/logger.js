// Prints one line per request, for example:
// [2026-12-25T10:15:30.000Z] a1b2c3d4 POST /api/expenses 201 - 12ms
function logger(req, res, next) {
  const startTime = Date.now();

  // 'finish' fires when the response has been sent, so the final status code is known.
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const shortId = req.id.slice(0, 8);
    console.log(`[${new Date().toISOString()}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });

  next();
}

module.exports = logger;
