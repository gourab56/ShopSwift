import dotenv from "dotenv";
import connectDB from "./db/index.js";
import app from "./app.js"; // assuming Express app is in app.js

dotenv.config({ path: "./.env" });

const PORT = process.env.PORT || 8000;

// Connect DB and then start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(` Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to database");
    process.exit(1);
  });
