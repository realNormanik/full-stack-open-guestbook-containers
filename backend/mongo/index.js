const mongoose = require("mongoose");
const Entry = require("./models/Entry");
const { MONGODB_URI, MONGODB_NAME } = require("../util/config");

let connection;

// one connection, reused between requests; retried if it failed
const connectDB = () => {
  if (!MONGODB_URI || !MONGODB_NAME) {
    return Promise.reject(new Error("MONGODB_URI and MONGODB_NAME must be set"));
  };

  connection ??= mongoose
    .connect(MONGODB_URI, { dbName: MONGODB_NAME })
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => {
      connection = undefined;
      throw error;
    });

  return connection;
};

module.exports = {
  Entry,
  connectDB
};
