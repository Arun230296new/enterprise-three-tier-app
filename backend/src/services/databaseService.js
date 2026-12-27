const pool = require("../config/database");

async function executeQuery(sql, parameters = []) {
  const [rows] = await pool.execute(sql, parameters);
  return rows;
}

async function checkDatabaseConnection() {
  await pool.query("SELECT 1");
  return true;
}

module.exports = {
  executeQuery,
  checkDatabaseConnection
};
