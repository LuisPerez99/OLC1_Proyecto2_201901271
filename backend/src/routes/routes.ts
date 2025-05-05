import express from "express";
import { ejecutar } from "../controller/ejecutarController";
import { getSimbolos } from "../controller/tablaSimbolosController";
import { getErroresReporte } from "../controller/reporteErroresController";

const router = express.Router();

router.post("/ejecutar", ejecutar);
router.get("/simbolos", getSimbolos);
router.get("/errores", getErroresReporte);

export default router;

