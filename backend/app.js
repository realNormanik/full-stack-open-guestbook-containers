const path = require("path");
const express = require("express");
const logger = require("morgan");

const entriesRouter = require("./routes/entries");

const app = express();

app.use(logger("dev"));
app.use(express.json());

app.use(express.static(path.join(__dirname, "dist")));

app.use("/api/entries", entriesRouter);

app.use((error, req, res, next) => {
  if (["ValidationError", "CastError"].includes(error.name)) {
    return res.status(400).json({ error: error.message });
  };

  next(error);
});

module.exports = app;
