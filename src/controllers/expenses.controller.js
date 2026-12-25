const { BASE_PATH } = require('../config');
const expenseModel = require('../models/expense.model');

// Controllers are async functions. If one of them throws, Express 5 sends the error to the error handler.

function sendNotFound(res) {
  res.status(404).json({
    error: { status: 404, message: 'Expense not found' },
  });
}

async function listExpenses(req, res) {
  const expenses = await expenseModel.findAll(req.query.category);
  res.status(200).json({ count: expenses.length, data: expenses });
}

async function getExpense(req, res) {
  const expense = await expenseModel.findById(req.params.id);
  if (!expense) {
    sendNotFound(res);
    return;
  }
  res.status(200).json({ data: expense });
}

async function createExpense(req, res) {
  const expense = await expenseModel.create(req.body);
  res.set('Location', `${BASE_PATH}/${expense.id}`);
  res.status(201).json({ data: expense });
}

async function replaceExpense(req, res) {
  const expense = await expenseModel.replace(req.params.id, req.body);
  if (!expense) {
    sendNotFound(res);
    return;
  }
  res.status(200).json({ data: expense });
}

async function patchExpense(req, res) {
  const expense = await expenseModel.update(req.params.id, req.body);
  if (!expense) {
    sendNotFound(res);
    return;
  }
  res.status(200).json({ data: expense });
}

async function deleteExpense(req, res) {
  const deleted = await expenseModel.remove(req.params.id);
  if (!deleted) {
    sendNotFound(res);
    return;
  }
  res.status(204).end();
}

module.exports = {
  listExpenses,
  getExpense,
  createExpense,
  replaceExpense,
  patchExpense,
  deleteExpense,
};
