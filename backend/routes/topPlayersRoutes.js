import express from "express";
import { getTopPlayers } from "../controllers/playersController.js";

const router = express.Router();

router.get("/", getTopPlayers);

export default router;

