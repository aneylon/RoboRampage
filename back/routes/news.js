const express = require("express");
const router = express.Router();
const NewsItem = require("../models/News");
const loggingMiddleWare = require("../middleware/logger");

const requireAuth = require("../middleware/requireAuth");

const newsItems = [
  {
    id: 1,
    publishDate: "14/10/2026",
    title: "Add news route.",
    content: "Added a new route for getting news articles.",
    modDate: "14/10/2026",
    author: "admin",
  },
  {
    id: 2,
    publishDate: "21/10/2026",
    title: "Add news results.",
    content: "Added more results when getting news items.",
    modDate: "22/10/2026",
    author: "admin",
  },
];

router.use(loggingMiddleWare);

router.get("/", (req, res) => {
  res.send(newsItems);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  res.json(newsItems[id]);
});

// TODO : Protect this route
router.use(requireAuth);

router.post("/", (req, res) => {
  const { title, content } = req.body;
  date = new Date();
  publishDate = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
  // newsItems.push({
  //   title, content,
  //   id: newsItems.length + 1,
  //   author : 'admin', // TODO Get username / id ?
  //   modDate: publishDate,
  //   publishDate
  // })
  let newNews = new NewsItem({
    title,
    content,
    author: "test",
    publishDate,
    modDate: publishDate,
  });
  newNews.save().then((res) => {
    console.log("saved?", res);
  });
  res.json({
    message: "Success : Added news item.",
    newsItem: {
      title,
      content,
    },
  });
});

module.exports = router;
