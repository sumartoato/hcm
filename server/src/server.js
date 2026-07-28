const app = require('./app');
const env = require('./config/env');
const sequelize = require('./config/database');
require('./models');

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    await sequelize.sync({ alter: true });
    console.log('Database models synchronized.');

    app.listen(env.port, () => {
      console.log(`HRD server listening on http://localhost:${env.port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
