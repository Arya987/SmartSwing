# SmartSwing – Golf Swing Analysis App (Prototype)

SmartSwing is a **mobile-first golf swing analysis app**.  
It’s designed as a prototype for a computer-vision based system that:

- Records a golf swing from the smartphone camera
- Sends swing metadata to a backend analysis service
- Receives a **Swing Accuracy Score (0–100)** and error flags
- Shows visual feedback and tracks progress over time

This repo contains:

- `mobile/` – React Native (Expo) app UI  
- `server/` – Node + Express backend with a **mock ML analysis service**  
  (you can later replace `mockAnalysis.ts` with your real ML model or a Python service)

---

## Tech Stack

- **Mobile:** React Native + Expo, TypeScript
- **Navigation:** @react-navigation/native
- **Backend:** Node.js, TypeScript, Express
- **Storage (mobile):** In-memory + TODO: AsyncStorage or backend DB

---

## Getting Started

### 1. Backend

```bash
cd server
npm install
npm run dev   # or: npm run build && npm start
