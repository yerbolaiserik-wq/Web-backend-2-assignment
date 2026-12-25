// The only place where errors are turned into responses.
// Express knows this is an error handler because it has four arguments, and it must be registered last.
// In Express 5, errors thrown in async functions reach this handler automatically.
function errorHandler(err, req, res, next) {
  // express.json() sets this type when the body is not valid JSON.
  if (err.type === 'entity.parse.failed') {
    res.status(400).json({
      error: { status: 400, message: 'Invalid JSON in request body' },
    });
    return;
  }

  // The real error (with the stack trace) is logged on the server only.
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
