import express from "express";
import cors from "cors";
import menuRoutes from "../src/routes/menuRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/menus", menuRoutes);

export default app;
