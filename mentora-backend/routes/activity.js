const router = require("express").Router();
const a = require("../controllers/ActivityController");

router.post("/log", a.log);
router.get("/feed/:userId", a.feed);
router.post("/content", a.contentView);

module.exports = router;
