import express from "express";
import dotenv from "dotenv";
import router from "./api/routes.ts";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

import connectDB from "./db/connectToDb.ts";

const mongoUrl = process.env.MONGO_URI;
if (!mongoUrl) {
  throw new Error("MONGO_URI is not defined in environment variables");
}

app.get("/", (req, res) => {
  res.send("Hello, World!");
});
app.use(express.json());
app.use("/api", router);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}).catch((error) => {
  console.error("Failed to connect to the database:", error);
  process.exit(1);
});
