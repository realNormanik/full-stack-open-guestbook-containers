const mongoose = require("mongoose");
const Entry = require("./mongo/models/Entry");
const { MONGODB_URI, MONGODB_NAME } = require("./util/config");

const entries = [
  { author: "Alice", message: "Great website!" },
  { author: "John", message: "Greetings to everyone." },
  { author: "Proxy", message: "I'll stop by here again." }
];

const seed = async () => {
  if (!MONGODB_URI || !MONGODB_NAME) {
    throw new Error("MONGODB_URI and MONGODB_NAME must be set");
  };

  await mongoose.connect(MONGODB_URI, { dbName: MONGODB_NAME });

  // Adds only missing examples, so the command can be run repeatedly
  const result = await Entry.bulkWrite(
    entries.map((entry) => ({
      updateOne: { filter: entry, update: { $setOnInsert: entry }, upsert: true }
    }))
  );

  console.log(`Seeded ${result.upsertedCount} entries into ${MONGODB_NAME}`);
};

seed()
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
