import express from "express";
import User from "../models/User.js";

const router = express.Router();


// 1️⃣ CREATE User
router.post("/", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// 2️⃣ READ All Users
router.get("/all", async (req, res) => {
  const users = await User.find();
  res.json(users);
});


// 3️⃣ UPDATE User
router.put("/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// 4️⃣ DELETE User
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted successfully" });
});

export default router;
