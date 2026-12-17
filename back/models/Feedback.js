const mongoose = require("mongoose");

const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const Feedback = new Schema({
  id: ObjectId,
  email: String,
  bugOrFeedback: String,
});

module.exports = mongoose.model("Feedback", Feedback);
