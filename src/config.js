const path = require('node:path');

module.exports = {
  PORT: Number(process.env.PORT) || 3000,
  BASE_PATH: '/api/expenses',
  DATA_FILE: path.join(__dirname, '..', 'data', 'expenses.json'),
  STUDENT: {
    fullName: 'Aisyerik Yerbol',
    group: 'SE-2536',
    variant: 9,
    resource: 'expenses',
  },
};
