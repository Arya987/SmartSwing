import { v4 as uuidv4 } from "uuid";

type Metadata = {
  handedness?: "left" | "right";
  club?: string;
};

export async function mockAnalyzeSwing(videoId: string, metadata: Metadata) {
  // In real life, you would:
  // 1. Run pose estimation on frames from videoId
  // 2. Extract temporal features
  // 3. Run ML model for score + error detection

  const swingId = uuidv4();

  // Mock metrics
  const backswingPlaneConsistency = rand(0.6, 0.95);
  const downswingAlignment = rand(0.5, 0.95);
  const rotationStability = rand(0.4, 0.9);

  // Simple weighted score
  const score =
    Math.round(
      (backswingPlaneConsistency * 0.4 +
        downswingAlignment * 0.4 +
        rotationStability * 0.2) *
        100
    );

  const errors: string[] = [];
  if (downswingAlignment < 0.7) errors.push("over_the_top");
  if (rotationStability < 0.65) errors.push("early_extension");
  if (backswingPlaneConsistency < 0.7) errors.push("wrist_hinge_issue");

  return {
    swingId,
    videoId,
    metadata,
    score,
    errors,
    metrics: {
      backswingPlaneConsistency,
      downswingAlignment,
      rotationStability
    },
    createdAt: new Date().toISOString()
  };
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}
