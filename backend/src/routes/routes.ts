import express from "express";
import { ejecutar } from "../controller/ejecutarController";

const router = express.Router();

router.post("/ejecutar", ejecutar);

export default router;

