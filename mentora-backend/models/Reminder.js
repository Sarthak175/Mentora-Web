const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  text: String,

  remindAt: Date,

  sent: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });

module.exports =
  mongoose.model("Reminder", ReminderSchema);
