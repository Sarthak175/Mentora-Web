const router = require("express").Router();
const g = require("../controllers/GamificationController");

router.post("/complete", g.completeTask);
router.get("/leaderboard", g.leaderboard);

module.exports = router;
