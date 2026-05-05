import express from "express";
import cors from "cors";
import sampleRoutes from "./routes/sampleRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/samples", sampleRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
