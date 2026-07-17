import RegistrerAdminController from "../Controller/regisrerAdminController.js"

import express from "express"

const router = express.Router();

router.route("/")
.post(RegistrerAdminController.registrer)

router.route("/verifyCodeEmail")
.post (RegistrerAdminController.verifyCode)

export default router