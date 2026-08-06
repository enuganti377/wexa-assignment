const driver = require("../config/db");

const recommendCourse = async (req, res) => {
  const session = driver.session();

  try {
    const { student } = req.params;

    // Courses already enrolled by the selected student
    const myCoursesResult = await session.run(
      `
      MATCH (s:Student {name:$student})-[:ENROLLED_IN]->(c:Course)
      RETURN c.name AS course
      `,
      { student }
    );

    const myCourses = myCoursesResult.records.map(record =>
      record.get("course")
    );

    // Friend's courses
    const result = await session.run(
      `
      MATCH (s:Student {name:$student})-[:FRIEND_WITH]->(friend:Student)
      MATCH (friend)-[:ENROLLED_IN]->(course:Course)

      RETURN DISTINCT
        friend.name AS friend,
        course.name AS course
      `,
      { student }
    );

    const recommendations = result.records
      .map(record => ({
        friend: record.get("friend"),
        course: record.get("course"),
      }))
      .filter(item => !myCourses.includes(item.course));

    res.json(recommendations);

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  } finally {
    await session.close();
  }
};

module.exports = { recommendCourse };