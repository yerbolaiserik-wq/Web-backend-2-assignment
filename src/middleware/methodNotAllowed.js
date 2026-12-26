// Creates a middleware for a path.
function methodNotAllowed(allowedMethods) {
  return (req, res) => {
    res.set('Allow', allowedMethods.join(', '));
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  };
}

module.exports = methodNotAllowed;
