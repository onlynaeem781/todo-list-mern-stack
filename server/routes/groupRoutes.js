import express from "express";
import Group from "../models/Group.js";
import Todo from "../models/Todo.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const groups = await Group.find().sort({ order: 1, createdAt: 1 });
    res.json(groups);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) {
      res.status(400).json({ error: "Group name is required" });
      return;
    }
    const count = await Group.countDocuments();
    const group = await Group.create({
      name: name.trim(),
      order: count,
    });
    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const update = {};
    if (typeof name === "string" && name.trim()) update.name = name.trim();
    if (Object.keys(update).length === 0) {
      res.status(400).json({ error: "No valid updates" });
      return;
    }
    const group = await Group.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });
    if (!group) {
      res.status(404).json({ error: "Group not found" });
      return;
    }
    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const group = await Group.findByIdAndDelete(req.params.id);
    if (!group) {
      res.status(404).json({ error: "Group not found" });
      return;
    }
    await Todo.updateMany({ group: group._id }, { $unset: { group: 1 } });
    res.json({ message: "Group deleted", id: group._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
