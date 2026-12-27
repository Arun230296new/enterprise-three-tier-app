require("dotenv").config();

const validateEnvironment = require("./config/env");
const app = require("./app");

validateEnvironment();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Backend API running on port ${PORT}`);
});

function shutdown(signal) {
  console.log(`${signal} received. Shutting down...`);
  server.close(() => process.exit(0));
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
