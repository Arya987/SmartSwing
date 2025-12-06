import express from "express";
import cors from "cors";
import analysisRouter from "./routes/analysis";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "smartswing-server" });
});

app.use("/api", analysisRouter);

app.listen(PORT, () => {
  console.log(`SmartSwing server running on http://localhost:${PORT}`);
});
