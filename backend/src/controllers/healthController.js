function getHealth(req, res) {
  res.status(200).json({
    success: true,
    status: "healthy",
    service: "backend",
    timestamp: new Date().toISOString()
  });
}

module.exports = { getHealth };
