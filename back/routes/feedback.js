const express = require("express");
const Feedback = require("../models/Feedback");
const router = express.Router();

router.post("/", (req, res) => {
  const { email, bugOrFeedback } = req.body;
  console.log(email, bugOrFeedback);
  let newFeedback = new Feedback({
    email,
    bugOrFeedback,
  });

  newFeedback.save().then((res) => {
    console.log("saved?", res);
  });

  res.json({
    message: "Success : Added feedback.",
    feedbackItem: {
      email,
      bugOrFeedback,
    },
  });
});

module.exports = router;
