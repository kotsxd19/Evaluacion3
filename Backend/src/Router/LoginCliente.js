import express from "express"

const router = express.Router();

import LoginClienteControlador from "../Controller/loginClienteController.js"

router.route("/")
.post(LoginClienteControlador.login)

export default router
