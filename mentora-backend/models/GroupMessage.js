const mongoose = require("mongoose");

const GroupMessageSchema = new mongoose.Schema({

  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Group"
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  text: String

}, { timestamps: true });

module.exports = mongoose.model(
  "GroupMessage",
  GroupMessageSchema
);
