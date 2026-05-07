import express from "express";

import clothesRoutes from "./routes/clothes.route.js";

const app = express();

app.use(express.json());

app.use("/api/clothes", clothesRoutes);

export default app;