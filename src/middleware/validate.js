const expenseModel = require('../models/expense.model');

// Creates a middleware that checks req.body with the rules from the model.
// validate(false) requires every field (POST, PUT); validate(true) checks only the fields sent (PATCH).
function validate(isPatch) {
  return (req, res, next) => {
    const body = req.body;

    if (body === undefined || body === null || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({
        error: { status: 400, message: 'Request body must be a JSON object' },
      });
      return;
    }

    const errors = expenseModel.validate(body, isPatch);
    if (errors.length > 0) {
      res.status(400).json({
        error: { status: 400, message: 'Validation failed', details: errors },
      });
      return;
    }

    next();
  };
}

module.exports = validate;
