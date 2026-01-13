require('dotenv').config();

module.exports = {
  secretKey: process.env.SECRET_KEY,
  dbConnectionString: process.env.DB_CONNECTION_STRING,
};
