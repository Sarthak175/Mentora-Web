const express = require("express");
const router = express.Router();
const r = require("../controllers/ReminderController");

router.post("/", r.create);
router.get("/:userId", r.list);

module.exports = router;
