import dotevn from "dotenv";
dotevn.config()
import app from "./app.js";
import connectDB from "./config/db.js";
connectDB()
const PORT = process.env.PORT || 5000;

app.listen(PORT,() => {
    console.log(`server running on port ${PORT}`);
});