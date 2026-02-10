const User = require("../models/User");

/* ======================
   Add Points + Streak
====================== */

exports.completeTask = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "No user" });
    }

    user.points += 50;
    user.streak += 1;

    checkBadges(user);

    await user.save();

    res.json(user);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ======================
   Badge Rules
====================== */

function checkBadges(user) {
  const rules = [
    { points: 50, badge: "First Win" },
    { points: 250, badge: "Consistent Starter" },
    { points: 500, badge: "Focus Master" }
  ];

  rules.forEach(r => {
    if (
      user.points >= r.points &&
      !user.badges.includes(r.badge)
    ) {
      user.badges.push(r.badge);
    }
  });
}

/* ======================
   Leaderboard
====================== */

exports.leaderboard = async (req, res) => {
  const top = await User.find()
    .sort({ points: -1 })
    .limit(10)
    .select("name points streak badges");

  res.json(top);
};
