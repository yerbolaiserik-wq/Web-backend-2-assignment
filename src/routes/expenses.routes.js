const express = require('express');
const controller = require('../controllers/expenses.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

// This router is mounted at /api/expenses in app.js, so '/' here means /api/expenses.
router
  .route('/')
  .get(controller.listExpenses)
  .post(validate(false), controller.createExpense)
  .all(methodNotAllowed(['GET', 'POST']));

router
  .route('/:id')
  .get(controller.getExpense)
  .put(validate(false), controller.replaceExpense)
  .patch(validate(true), controller.patchExpense)
  .delete(controller.deleteExpense)
  .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

module.exports = router;
