const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/AssignmentController");

router.post("/", ctrl.create);
router.get("/:userId", ctrl.list);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;
