// import express from "express";
// import dotenv from "dotenv";
// import connectDB from "../src/config/db.js";
// import menuRoutes from "../src/routes/menuRoutes.js";

// dotenv.config();
// connectDB();

// const app = express();
// app.use(express.json());

// app.use("/api/menus", menuRoutes);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

await connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
