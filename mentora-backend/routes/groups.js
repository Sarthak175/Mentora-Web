const express = require("express");
const router = express.Router();
const g = require("../controllers/GroupController");

router.post("/", g.create);
router.post("/join", g.join);
router.get("/user/:userId", g.listForUser);

router.post("/message", g.postMessage);
router.get("/messages/:groupId", g.getMessages);

module.exports = router;
