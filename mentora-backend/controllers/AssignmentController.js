const Assignment = require("../models/Assignment");

exports.create = async (req, res) => {
  const doc = await Assignment.create(req.body);
  res.json(doc);
};

exports.list = async (req, res) => {
  const data = await Assignment.find({
    userId: req.params.userId
  });
  res.json(data);
};

exports.update = async (req, res) => {
  const doc = await Assignment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(doc);
};

exports.remove = async (req, res) => {
  await Assignment.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
};
