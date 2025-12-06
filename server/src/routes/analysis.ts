import { Router } from "express";
import { mockAnalyzeSwing } from "../services/mockAnalysis";

const router = Router();

router.post("/analyze-swing", async (req, res) => {
  try {
    const { videoId, metadata } = req.body || {};
    if (!videoId) {
      return res.status(400).json({ error: "videoId is required" });
    }

    const result = await mockAnalyzeSwing(videoId, metadata || {});
    res.json(result);
  } catch (err) {
    console.error("Error in /analyze-swing:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
