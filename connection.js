const mongoose = require("mongoose");

// MongoDB connection URL
const mongoURL = ("mongodb+srv://vismayaps07_db_user:VYf4ym6fQmjcSSWm@cluster0.bm2lrde.mongodb.net/?appName=Cluster0");

mongoose
  .connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Connected to MongoDB successfully");
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error);
  });
