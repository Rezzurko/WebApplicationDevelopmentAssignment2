
import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";

mongoose.Promise = global.Promise;

mongoose
  .connect(config.mongoUri)
  .then(() => {
    console.log("Connected to the database!");
    console.log("Connected database:", mongoose.connection.name);
  })
  .catch((err) => {
    console.error("MongoDB connection failed:");
    console.error(err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to User application." });
});

app.listen(config.port, (err) => {
  if (err) {
    console.log(err);
  }
  console.info("Server started on port %s.", config.port);
});
