import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./controller/UserController.js";
import testRoutes from "./controller/TestController.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/test", testRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});