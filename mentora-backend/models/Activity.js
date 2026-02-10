const mongoose = require("mongoose");

const ActivitySchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  type: String,      // assignment | video | reel | badge
  text: String,

  meta: Object       // optional extra data

}, { timestamps: true });

module.exports = mongoose.model(
  "Activity",
  ActivitySchema
);
