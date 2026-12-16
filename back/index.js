const express = require("express");
var cors = require("cors");
const bodyParser = require("body-parser");
const morgan = require("morgan");

const mongoose = require("mongoose");

require("dotenv").config();

const app = express();
const port = process.env.PORT;
const mongo_uri = process.env.MONGO_URI;

app.use(morgan("dev"));
app.use(cors());

app.use(bodyParser.json());

const auth = require("./routes/auth");
const news = require("./routes/news");
const game = require("./routes/game");
const feedback = require("./routes/feedback");

app.get("/", (req, res) => {
  res.send("Hello Robo!");
});

app.use("/auth", auth);
app.use("/news", news);
app.use("/game", game);
app.use("/feedback", feedback);

mongoose
  .connect(mongo_uri)
  .then(() => {
    console.log("mongo connected!");
    app.listen(port, () => {
      console.log(`Robo backend listening on port ${port}`);
    });
  })
  .catch((error) => console.error(error));
