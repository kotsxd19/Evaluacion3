import express from "express"

const router = express.Router();

import LogoutControlador from "../Controller/logoutController.js"

router.route("/")
.post(LogoutControlador.logout)

export default router
