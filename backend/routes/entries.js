const express = require("express");
const { Entry, connectDB } = require("../mongo");
const router = express.Router();

router.use(async (req, res, next) => {
  await connectDB();
  next();
});

/* GET entries listing. */
router.get("/", async (_, res) => {
  const entries = await Entry.find({}).sort({ _id: -1 });
  res.send(entries);
});

/* POST entry to listing. */
router.post("/", async (req, res) => {
  const { author, message } = req.body ?? {};
  const entry = await Entry.create({ author, message });
  res.status(201).send(entry);
});

/* DELETE entry. */
router.delete("/:id", async (req, res) => {
  await Entry.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

module.exports = router;
