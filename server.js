import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Test route
app.get("/api/ping", (req, res) => {
  res.json({ message: "Serveur TaskFlow operationnel" });
});

// Routes API
app.use("/api/tasks", taskRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connecté");
    app.listen(process.env.PORT, () => {
      console.log(`Serveur lancé sur le port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.log(err));