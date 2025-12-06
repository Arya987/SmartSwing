export type SwingMetrics = {
  backswingPlaneConsistency: number;
  downswingAlignment: number;
  rotationStability: number;
};

export type SwingAnalysis = {
  swingId: string;
  videoId: string;
  score: number;
  errors: string[];
  metrics: SwingMetrics;
  createdAt: string;
};
