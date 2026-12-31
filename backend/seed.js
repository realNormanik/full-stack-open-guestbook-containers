import mongoose from "mongoose";
import Entry from "./entry.js";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_NAME = process.env.MONGODB_NAME;

if (!MONGODB_URI || !MONGODB_NAME) {
  console.log("missing MONGODB_URI or MONGODB_NAME");
  process.exit(1);
};

const examples = [
  { author: "Alice", message: "Great website!" },
  { author: "John", message: "Greetings to everyone." },
  { author: "Proxy", message: "I'll stop by here again." },
];

try {
  await mongoose.connect(MONGODB_URI, { dbName: MONGODB_NAME });

  const result = await Entry.bulkWrite(
    examples.map((example) => ({
      updateOne: { filter: example, update: { $setOnInsert: example }, upsert: true },
    }))
  );

  console.log(`added ${result.upsertedCount} entries`);
} catch (error) {
  console.log("seeding failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
};
