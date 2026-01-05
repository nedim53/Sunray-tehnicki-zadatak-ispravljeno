import express from "express";
import cors from "cors";
import lineupRoutes from "./routes/lineupRoutes.js";
import playersRoutes from "./routes/playersRoutes.js";
import topPlayersRoutes from "./routes/topPlayersRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/lineup", lineupRoutes);
app.use("/api/players", playersRoutes);
app.use("/api/top-players", topPlayersRoutes);

app.listen(PORT, () => {
  console.log(`Server radi na portu ${PORT}`);
});
