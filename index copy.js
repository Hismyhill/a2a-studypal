import express from "express";
import dotenv from "dotenv";
import studyPalRoute from "./src/routes/studyPalRoute.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to the StudyPal A2A agent!");
});
app.use("/", studyPalRoute);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`✅ StudyPal A2A agent running on port ${port}`);
});
