import path from "path";
import express from "express";
import mongoose from "mongoose";
import Entry from "./entry.js";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_NAME = process.env.MONGODB_NAME;
const PORT = process.env.PORT || 3000;

if (!MONGODB_URI || !MONGODB_NAME) {
  console.log("missing MONGODB_URI or MONGODB_NAME");
  process.exit(1);
};

const app = express();
app.use(express.json());

app.use(express.static(path.join(import.meta.dirname, "dist")));

app.get("/api/entries", async (req, res) => {
  res.json(await Entry.find({}).sort({ _id: -1 }));
});

app.post("/api/entries", async (req, res) => {
  const { author, message } = req.body ?? {};
  res.status(201).json(await Entry.create({ author, message }));
});

app.delete("/api/entries/:id", async (req, res) => {
  await Entry.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

app.use((error, req, res, next) => {
  if (["ValidationError", "CastError"].includes(error.name)) {
    return res.status(400).json({ error: error.message });
  };

  next(error);
});

mongoose
  .connect(MONGODB_URI, { dbName: MONGODB_NAME })
  .then(() => {
    console.log("connected to MongoDB");
    app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
  })
  .catch((error) => {
    console.log("error connecting to MongoDB:", error.message);
    process.exit(1);
  });
