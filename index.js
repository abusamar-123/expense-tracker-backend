import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import expenseRoutes from "./src/routes/expenseRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());               // ⭐ FIX: Move CORS to TOP
app.use(express.json());
app.use(morgan("dev"));

// connect to mongodb
connectDB();

app.get("/", (req, res) => {
  res.send("Expense Tracker API Running...");
});

// routes
app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);

app.listen(process.env.PORT, () =>
  console.log("Server running on port", process.env.PORT)
);
