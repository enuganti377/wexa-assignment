const express = require("express");
const cors = require("cors");
require("dotenv").config();

const driver = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const recommendRoutes = require("./routes/recommendRoutes");
const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://karthik-murex.vercel.app",
      ];

      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        origin.endsWith(".vercel.app")
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(express.json());


app.use("/students", studentRoutes);
app.use("/courses", courseRoutes);
app.use("/recommend", recommendRoutes);
// Test Connection

app.get("/friends", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (a:Student)-[:FRIEND_WITH]->(b:Student)
      RETURN a.name AS from, b.name AS to
    `);

    res.json(
      result.records.map(record => ({
        from: record.get("from"),
        to: record.get("to")
      }))
    );

  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    await session.close();
  }
});
app.get("/graph", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (s:Student)-[r:ENROLLED_IN]->(c:Course)
      RETURN s.name AS student, type(r) AS relation, c.name AS course
    `);

    res.json(
      result.records.map(record => ({
        student: record.get("student"),
        relation: record.get("relation"),
        course: record.get("course"),
      }))
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    await session.close();
  }
});

app.get("/test-query", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (me:Student {name:'Karthik'})-[:FRIEND_WITH]->(friend:Student)
      MATCH (friend)-[:ENROLLED_IN]->(course:Course)

      RETURN friend.name AS friend,
             course.name AS course
    `);

    res.json(
      result.records.map(record => ({
        friend: record.get("friend"),
        course: record.get("course")
      }))
    );

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  } finally {
    await session.close();
  }
});
app.get("/", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run("RETURN 1 AS number");

    res.json({
      success: true,
      number: result.records[0].get("number").toNumber(),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  } finally {
    await session.close();
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
