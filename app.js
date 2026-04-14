import dotenv from "dotenv"
dotenv.config();
import express from "express";
import authRoutes from "./routes/user.routes.js"
import bookingRoutes from "./routes/booking.routes.js";
import connectDB from "./config/db.js";


connectDB()

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/booking", bookingRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});

export default app;