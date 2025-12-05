import express from "express";
import auth from "../middleware/auth.js";

import { 
  addExpense, 
  getExpenses, 
  deleteExpense,
  getTotalSpent
} from "../controllers/expenseController.js";

const router = express.Router();

router.post("/", auth, addExpense);
router.get("/", auth, getExpenses);
router.delete("/:id", auth, deleteExpense);
router.get("/total", auth, getTotalSpent);

export default router;
