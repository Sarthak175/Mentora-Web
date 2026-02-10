const Activity = require("../models/Activity");
const User = require("../models/User");

/* ======================
   Log Activity
====================== */

exports.log = async (req, res) => {
  const doc = await Activity.create(req.body);
  res.json(doc);
};

/* ======================
   Get Feed
====================== */

exports.feed = async (req, res) => {
  const data = await Activity.find({
    userId: req.params.userId
  })
  .sort({ createdAt: -1 })
  .limit(25);

  res.json(data);
};

/* ======================
   Track Content View
====================== */

exports.contentView = async (req, res) => {
  const { userId, contentType } = req.body;

  const user = await User.findById(userId);

  if (!user) {
    return res.status(404).json({ error: "No user" });
  }

  user.points += 5;

  if (!user.badges.includes("Content Explorer") && user.points >= 100) {
    user.badges.push("Content Explorer");
  }

  await user.save();

  await Activity.create({
    userId,
    type: contentType,
    text: `Viewed ${contentType}`
  });

  res.json({ ok: true });
};
