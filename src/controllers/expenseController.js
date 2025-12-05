import Expense from "../models/Expense.js";

export const addExpense = async (req, res) => {
  try {
    const expense = await Expense.create({
      userId: req.user._id,
      title: req.body.title,
      amount: req.body.amount,
      category: req.body.category
    });

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Aggregation: total amount spent
export const getTotalSpent = async (req, res) => {
  try {
    const result = await Expense.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    res.json({ total: result[0]?.total || 0 });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
