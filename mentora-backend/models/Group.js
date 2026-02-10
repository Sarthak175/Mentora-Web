const mongoose = require("mongoose");

const GroupSchema = new mongoose.Schema({

  name: String,
  subject: String,
  description: String,

  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }]

}, { timestamps: true });

module.exports = mongoose.model("Group", GroupSchema);
