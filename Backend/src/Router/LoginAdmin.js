import express from "express"

const router = express.Router();

import LoginAdminControlador from "../Controller/loginAdminController.js"

router.route("/")
.post(LoginAdminControlador.login)

export default router
