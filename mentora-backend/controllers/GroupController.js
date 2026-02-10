const Group = require("../models/Group");
const GroupMessage = require("../models/GroupMessage");

/* =====================
   Create Group
===================== */

exports.create = async (req, res) => {
  const { name, subject, description, ownerId } = req.body;

  const g = await Group.create({
    name,
    subject,
    description,
    ownerId,
    members: [ownerId]
  });

  res.json(g);
};

/* =====================
   Join Group
===================== */

exports.join = async (req, res) => {
  const { groupId, userId } = req.body;

  const g = await Group.findById(groupId);

  if (!g.members.includes(userId)) {
    g.members.push(userId);
    await g.save();
  }

  res.json(g);
};

/* =====================
   List User Groups
===================== */

exports.listForUser = async (req, res) => {
  const data = await Group.find({
    members: req.params.userId
  });

  res.json(data);
};

/* =====================
   Post Message
===================== */

exports.postMessage = async (req, res) => {
  const msg = await GroupMessage.create(req.body);
  res.json(msg);
};

/* =====================
   Get Messages
===================== */

exports.getMessages = async (req, res) => {
  const msgs = await GroupMessage.find({
    groupId: req.params.groupId
  })
  .sort({ createdAt: 1 })
  .limit(200);

  res.json(msgs);
};
