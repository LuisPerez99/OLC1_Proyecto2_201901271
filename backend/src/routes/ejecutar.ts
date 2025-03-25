import express from "express";

const router = express.Router();

router.post("/ejecutar", (req, res) => {
    const { entrada } = req.body;
    console.log(entrada);
    res.send({ salida: entrada });
});

export default router;

