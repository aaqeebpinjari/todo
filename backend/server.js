import express from "express";
import dotenv from "dotenv";
import todoRoutes from "./routes/todo.route.js";
import { connectDB } from "./config/db.js";
import cors from "cors";
import path from "path";

// ✅ 1. Load env FIRST before anything else
dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

// ✅ 2. Middleware
app.use(express.json());
app.use(cors());

app.use("/api/todos", todoRoutes);

// ✅ 3. Connect DB BEFORE starting server
connectDB();

// ✅ 4. Serve frontend if in production
const __dirname = path.resolve();
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

// ✅ 5. Start server
app.listen(PORT, () => {
  console.log(`✅ Server started at http://localhost:${PORT}`);
});
