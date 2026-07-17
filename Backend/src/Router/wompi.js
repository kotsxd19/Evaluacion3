import WompiControlador from "../Controller/wompiController.js"

import express from "express"

const router = express.Router();

router.route("/token")
.post(WompiControlador.generarToken)

router.route("/paymentTest")
.post (WompiControlador.paymentTest)

export default router