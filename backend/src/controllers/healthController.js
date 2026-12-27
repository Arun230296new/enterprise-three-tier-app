const { checkDatabaseConnection } = require("../services/databaseService");

function getHealth(_req, res) {
  res.status(200).json({
    success: true,
    status: "healthy",
    service: "backend",
    timestamp: new Date().toISOString()
  });
}

async function getReadiness(_req, res) {
  try {
    await checkDatabaseConnection();

    res.status(200).json({
      success: true,
      status: "ready",
      service: "backend",
      database: "connected",
      timestamp: new Date().toISOString()
    });
  } catch (_error) {
    res.status(503).json({
      success: false,
      status: "not_ready",
      service: "backend",
      database: "unavailable",
      timestamp: new Date().toISOString()
    });
  }
}

module.exports = { getHealth, getReadiness };