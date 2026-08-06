const express = require("express");
const router = express.Router();

const { recommendCourse } = require("../controllers/recommendController");

router.get("/:student", recommendCourse);

module.exports = router;