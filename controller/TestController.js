import express from "express";

const router = express.Router();


// 2️⃣ READ All Users
router.get("/", async (req, res) => {
  return res.json({"message": "Test route is working!"});
});


export default router;
