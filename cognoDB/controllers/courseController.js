const driver = require("../config/db");

const getCourses = async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (c:Course)
      RETURN c.name AS name
    `);

    const courses = result.records.map(record => ({
      name: record.get("name")
    }));

    res.json(courses);

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  } finally {
    await session.close();
  }
};

module.exports = { getCourses };