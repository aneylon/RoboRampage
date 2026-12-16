const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  const { email, bugOrFeedback } = req.body;
  console.log(email, bugOrFeedback);

  res.json({
    message: "Success : Added feedback.",
    feedbackItem: {
      email,
      bugOrFeedback,
    },
  });
});

module.exports = router;
