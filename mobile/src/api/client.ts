import { SwingAnalysis } from "@types";

const BASE_URL = "http://10.171.90.240:4000"; // change for real device

export async function analyzeSwing(videoId: string) {
  const res = await fetch(`${BASE_URL}/api/analyze-swing`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      videoId,
      metadata: {
        handedness: "right",
        club: "7-iron"
      }
    })
  });

  if (!res.ok) {
    throw new Error("Failed to analyze swing");
  }

  const data = (await res.json()) as SwingAnalysis;
  return data;
}
