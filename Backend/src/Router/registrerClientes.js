import RegistrerClienteController from "../Controller/registrerClientesController.js"

import express from "express"

const router = express.Router();

router.route("/")
.post(RegistrerClienteController.registrer)

router.route("/verifyCodeEmail")
.post (RegistrerClienteController.verifyCode)

export default router