const express = require('express');
const { BASE_PATH } = require('./config');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const infoRoutes = require('./routes/info.routes');
const expensesRoutes = require('./routes/expenses.routes');

const app = express();

// Middleware runs in the order it is registered, so the order below matters.
app.use(requestId);
app.use(logger);
app.use(express.json());

app.use('/', infoRoutes);
app.use(BASE_PATH, expensesRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
