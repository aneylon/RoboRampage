const mongoose = require("mongoose");

const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const NewsItem = new Schema({
  id: ObjectId,
  title: String,
  content: String,
  author: String,
  publishDate: Date,
  modDate: Date,
});

module.exports = mongoose.model("NewsItem", NewsItem);
