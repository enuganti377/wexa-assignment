#  Course Recommendation System using CognoDB (Neo4j)

## Project Overview

This project is a Graph Database-based Course Recommendation System developed as part of the **WEXA AI Assignment**.

The application recommends courses to students based on their social relationships using **Neo4j (CognoDB)**. Instead of using traditional SQL joins, it leverages graph relationships such as **FRIEND_WITH** and **ENROLLED_IN** to generate intelligent recommendations.

---

#  Technologies Used

## Frontend
- React.js
- React Router
- Axios
- HTML5
- CSS3
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- Neo4j (CognoDB)
- Cypher Query Language

## Tools
- Git
- GitHub
- Postman
- VS Code

---

#  Features

- User-friendly React interface
- Display available courses
- Display students
- Graph-based course recommendation engine
- Neo4j graph database integration
- Friend-based recommendation logic
- REST API using Express
- Responsive UI

---

#  Graph Recommendation Logic

The recommendation system follows this graph relationship:

```

(Student)
│
FRIEND\_WITH
│
(Friend)
│
ENROLLED\_IN
│
(Course)

```

Example:

```

Karthik
↓
FRIEND\_WITH
↓
Rahul
↓
ENROLLED\_IN
↓
Node.js

```

Since Rahul is enrolled in **Node.js** and Karthik is not, the system recommends **Node.js** to Karthik.

---

#  Project Structure

```

wexa-assignment/
│
├── frontend/
│ ├── src/
│ ├── assets/
│ ├── components/
│ ├── Pages/
│ └── package.json
│
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── routes/
│ ├── seed/
│ ├── server.js
│ └── package.json
│
└── README.md

```

---

#  Installation

## Clone Repository

```bash
git clone https://github.com/enuganti377/wexa-assignment.git
```

---

## Backend Setup

```bash
cd backend
```

Install packages

```bash
npm install
```

Run the backend

```bash
npm run dev
```

Backend runs on

```

http://localhost:5000

```

---

## Frontend Setup

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run the frontend

```bash
npm run dev
```

Frontend runs on

```

http://localhost:5173

```

---

# 📡 API Endpoints

## Get Students

```

GET /students

```

## Get Courses

```

GET /courses

```

## Get Recommendations

```

GET /recommend/:student

```

Example

```

GET /recommend/Karthik

```

Response

```json
[
  {
    "friend": "Rahul",
    "course": "Node.js"
  }
]
```

---






## Graph Relationship

```

Karthik
↓
FRIEND\_WITH
↓
Rahul
↓
ENROLLED\_IN
↓
Node.js

```

---

#  Future Enhancements

- User Authentication
- Course Search
- Interactive Graph Visualization
- Instructor Recommendations
- Skill-Based Recommendations
- Deployment on Cloud

---

#  Author

**Enuganti**

GitHub:
https://github.com/enuganti377

---


