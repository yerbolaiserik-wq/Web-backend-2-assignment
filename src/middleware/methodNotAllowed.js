// Creates a middleware for a path that exists but does not support the method that was used.
// It is registered with .all() after the supported methods, so it only runs for the other ones.
function methodNotAllowed(allowedMethods) {
  return (req, res) => {
    res.set('Allow', allowedMethods.join(', '));
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  };
}

module.exports = methodNotAllowed;
