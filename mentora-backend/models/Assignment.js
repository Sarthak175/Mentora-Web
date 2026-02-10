const mongoose = require("mongoose");

const AssignmentSchema = new mongoose.Schema({
  userId: String,
  title: String,
  subject: String,
  dueDate: Date,
  completed: Boolean
});

module.exports = mongoose.model("Assignment", AssignmentSchema);
