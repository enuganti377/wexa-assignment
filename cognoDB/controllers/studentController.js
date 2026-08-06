const driver = require("../config/db");

const getStudents = async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (s:Student)
      RETURN s.name AS name
    `);

    const students = result.records.map(record => ({
      name: record.get("name")
    }));

    res.json(students);

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });

  } finally {
    await session.close();
  }
};

module.exports = { getStudents };