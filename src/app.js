import express from "express";
import cors from "cors";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

// 1️⃣ Middleware
app.use(cors());           // للسماح بالطلبات من أي Origin
app.use(express.json());   // لتحليل JSON body

// 2️⃣ Routes
app.use("/api/orders", orderRoutes);

// 3️⃣ Root endpoint (اختياري فقط للتأكد من أن السيرفر شغال)
app.get("/", (req, res) => {
  res.status(200).json({ message: "API WALID YAHAYA is running 🚀" });
});

export default app;