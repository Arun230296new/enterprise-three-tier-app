function getApiInfo(req, res) {
  res.status(200).json({
    success: true,
    message: "Enterprise application API",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development"
  });
}

module.exports = { getApiInfo };
