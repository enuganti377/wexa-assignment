const driver = require("../config/db");

async function seedDatabase() {
  const session = driver.session();

  try {
    // Clear the database
    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    // Insert seed data
    await session.run(`
      CREATE
      (k:Student {name:'Karthik'}),
      (r:Student {name:'Rahul'}),
      (p:Student {name:'Priya'}),

      (react:Course {name:'React'}),
      (node:Course {name:'Node.js'}),
      (mongo:Course {name:'MongoDB'}),

      (js:Skill {name:'JavaScript'}),
      (exp:Skill {name:'Express'}),
      (db:Skill {name:'Database'}),

      (john:Instructor {name:'John'}),

      (k)-[:ENROLLED_IN]->(react),

      (r)-[:ENROLLED_IN]->(react),
      (r)-[:ENROLLED_IN]->(node),

      (p)-[:ENROLLED_IN]->(node),
      (p)-[:ENROLLED_IN]->(mongo),

      (react)-[:COVERS]->(js),
      (node)-[:COVERS]->(exp),
      (mongo)-[:COVERS]->(db),

      (react)-[:TAUGHT_BY]->(john),
      (node)-[:TAUGHT_BY]->(john),
      (mongo)-[:TAUGHT_BY]->(john),

      (k)-[:FRIEND_WITH]->(r),
      (r)-[:FRIEND_WITH]->(p)
    `);

    console.log("✅ Seed data inserted successfully");

  } catch (err) {
    console.error(err);
  } finally {
    await session.close();
    await driver.close();
  }
}

seedDatabase();