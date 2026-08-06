const neo4j = require("neo4j-driver");
require("dotenv").config();

console.log("✅ db.js is loaded");

const driver = neo4j.driver(
  process.env.DB_URI,
  neo4j.auth.basic(
    process.env.DB_USERNAME,
    process.env.DB_PASSWORD
  )
);

console.log("Driver session type:", typeof driver.session);

module.exports = driver;