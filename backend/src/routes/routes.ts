import express from "express";
import { ejecutar } from "../controller/ejecutarController";
import { getSimbolos } from "../controller/tablasimbolosController";

const router = express.Router();

router.post("/ejecutar", ejecutar);
router.get("/simbolos", getSimbolos);

export default router;

