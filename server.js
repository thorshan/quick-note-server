import express, { json } from "express";
import dotenv from "dotenv";
dotenv.config();
import { connectToDb } from "./config/database.js";
import cors from "cors";

const app = express();
connectToDb();
app.use(cors({
    methods: ["GET", "PUT", "POST", "DELETE"]
}));
app.use(express.json());
const PORT = process.env.PORT || 8080;

import noteRoutes from "./routes/noteRoutes.js";
import draftRoutes from "./routes/draftRoutes.js";

app.use("/api/notes", noteRoutes);
app.use("/api/drafts", draftRoutes);

app.listen(PORT, () =>
  console.log(`[SERVER]: Server is running on http://localhost:${PORT}`),
);
