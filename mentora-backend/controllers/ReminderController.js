const Reminder = require("../models/Reminder");

/* create */

exports.create = async (req,res) => {
  const data = await Reminder.create(req.body);
  res.json(data);
};

/* list */

exports.list = async (req,res) => {
  const data = await Reminder.find({
    userId: req.params.userId
  });
  res.json(data);
};
