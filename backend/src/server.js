import express from "express";
import noteRouter from "./routes/notesRoutes.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
// Middleware to parse JSON bodies
app.use(express.json());
// Middleware for rate limiting
app.use(rateLimiter);

// Routes
app.use("/api/notes", noteRouter);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});
