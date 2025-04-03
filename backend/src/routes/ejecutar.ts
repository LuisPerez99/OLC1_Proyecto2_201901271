import express from "express";

const router = express.Router();

var parser = require('../interprete/parser/Parser.js');

router.post("/ejecutar", (req, res) => {
    const { entrada } = req.body;
    console.log(entrada);
    console.log(parser.parse(entrada));
    res.send({ salida: entrada });
});

export default router;

