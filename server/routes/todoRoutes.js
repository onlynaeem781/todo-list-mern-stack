import express from "express";
import mongoose from "mongoose";
import Todo from "../models/Todo.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    if (!title?.trim()) {
      res.status(400).json({ error: "Title is required" });
      return;
    }
    const { priority, groupId } = req.body;
    const doc = { title: title.trim() };
    if (priority && ["low", "medium", "high"].includes(priority)) {
      doc.priority = priority;
    }
    if (groupId && mongoose.Types.ObjectId.isValid(groupId)) {
      doc.group = groupId;
    }
    const todo = await Todo.create(doc);
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed, priority, groupId } = req.body;
    const update = {};
    if (typeof title === "string") update.title = title.trim();
    if (typeof completed === "boolean") update.completed = completed;
    if (priority && ["low", "medium", "high"].includes(priority)) update.priority = priority;
    if (groupId !== undefined) {
      update.group = groupId && mongoose.Types.ObjectId.isValid(groupId) ? groupId : null;
    }
    const todo = await Todo.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });
    if (!todo) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }
    res.json({ message: "Todo deleted", id: todo._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
