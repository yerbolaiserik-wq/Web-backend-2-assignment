const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { DATA_FILE } = require('../config');

// ---------- Reading and writing the data file ----------

async function writeAll(expenses) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(expenses, null, 2));
}

// If the file does not exist yet, it is created with [].
async function readAll() {
  try {
    const text = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(text);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeAll([]);
      return [];
    }
    throw error;
  }
}

// ---------- Data operations (they return null when the id is not found) ----------

async function findAll(category) {
  const expenses = await readAll();
  if (category === undefined) {
    return expenses;
  }
  return expenses.filter((expense) => {
    return expense.category.toLowerCase() === String(category).toLowerCase();
  });
}

async function findById(id) {
  const expenses = await readAll();
  const expense = expenses.find((item) => item.id === id);
  return expense || null;
}

async function create(data) {
  const now = new Date().toISOString();
  const expense = {
    id: crypto.randomUUID(),
    description: data.description,
    amount: data.amount,
    category: data.category,
    date: data.date,
    createdAt: now,
    updatedAt: now,
  };

  const expenses = await readAll();
  expenses.push(expense);
  await writeAll(expenses);
  return expense;
}

// Replaces all fields (PUT). The id and createdAt stay the same.
async function replace(id, data) {
  const expenses = await readAll();
  const index = expenses.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }

  const old = expenses[index];
  const expense = {
    id: old.id,
    description: data.description,
    amount: data.amount,
    category: data.category,
    date: data.date,
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };

  expenses[index] = expense;
  await writeAll(expenses);
  return expense;
}

// Changes only the fields that were sent (PATCH).
async function update(id, data) {
  const expenses = await readAll();
  const expense = expenses.find((item) => item.id === id);
  if (!expense) {
    return null;
  }

  if (data.description !== undefined) {
    expense.description = data.description;
  }
  if (data.amount !== undefined) {
    expense.amount = data.amount;
  }
  if (data.category !== undefined) {
    expense.category = data.category;
  }
  if (data.date !== undefined) {
    expense.date = data.date;
  }
  expense.updatedAt = new Date().toISOString();

  await writeAll(expenses);
  return expense;
}

// Returns true if the expense was deleted, false if the id was not found.
async function remove(id) {
  const expenses = await readAll();
  const index = expenses.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }

  expenses.splice(index, 1);
  await writeAll(expenses);
  return true;
}

// ---------- Validation rules for an expense ----------

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

// A date is valid if it looks like YYYY-MM-DD and is a real day (so 2026-02-30 is rejected).
function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    return false;
  }
  return date.toISOString().slice(0, 10) === value;
}

// Returns a list of all problems found (an empty list means the body is valid).
// For POST and PUT every field is required. For PATCH (isPatch = true) only the fields sent are checked.
function validate(body, isPatch) {
  const errors = [];

  if (body.description === undefined) {
    if (!isPatch) {
      errors.push('description is required');
    }
  } else if (!isNonEmptyString(body.description)) {
    errors.push('description must be a non-empty string');
  }

  if (body.amount === undefined) {
    if (!isPatch) {
      errors.push('amount is required');
    }
  } else if (!Number.isFinite(body.amount) || body.amount <= 0) {
    errors.push('amount must be a number greater than 0');
  }

  if (body.category === undefined) {
    if (!isPatch) {
      errors.push('category is required');
    }
  } else if (!isNonEmptyString(body.category)) {
    errors.push('category must be a non-empty string');
  }

  if (body.date === undefined) {
    if (!isPatch) {
      errors.push('date is required');
    }
  } else if (!isValidDate(body.date)) {
    errors.push('date must be a valid date in YYYY-MM-DD format');
  }

  return errors;
}

module.exports = { findAll, findById, create, replace, update, remove, validate };
