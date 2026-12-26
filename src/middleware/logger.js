// Prints one line per request
function logger(req, res, next) {
  const startTime = Date.now();

  
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const shortId = req.id.slice(0, 8);
    console.log(`[${new Date().toISOString()}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });

  next();
}

module.exports = logger;
