// This place for error to messages and logging.
// Express knows this is error handler middleware
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    res.status(400).json({
      error: { status: 400, message: 'Invalid JSON in request body' },
    });
    return;
  }

  console.error(err);

  if (res.headersSent) {
    next(err);
    return;
  }

  res.status(500).json({
    error: { status: 500, message: 'Internal server error', requestId: req.id },
  });
}

module.exports = errorHandler;
