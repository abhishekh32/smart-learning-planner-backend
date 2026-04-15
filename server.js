const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/smart-learning")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// Schema
const planSchema = new mongoose.Schema({
  title: String,
  description: String,
  duration: Number,
  completed: { type: Boolean, default: false }
});

const Plan = mongoose.model("Plan", planSchema);

// Routes

// Test
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// Get all plans
app.get("/plans", async (req, res) => {
  const plans = await Plan.find();
  res.json(plans);
});

// Add plan
app.post("/plans", async (req, res) => {
  const { title, description, duration } = req.body;

  const newPlan = new Plan({ title, description, duration });
  await newPlan.save();

  res.json({ message: "Plan added ✅" });
});

// Delete plan
app.delete("/plans/:id", async (req, res) => {
  await Plan.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted ❌" });
});

// Toggle complete
app.put("/plans/:id", async (req, res) => {
  const plan = await Plan.findById(req.params.id);
  plan.completed = !plan.completed;
  await plan.save();

  res.json({ message: "Updated ✅" });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});