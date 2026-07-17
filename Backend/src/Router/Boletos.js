import express from "express"
import BoletosController from "../Controller/BoletosController.js"
import {validateAuthCookie} from "../middlewares/authMiddleware.js"

const router = express.Router();

router.route("/")
.get(validateAuthCookie(["Cliente"]), BoletosController.getDatos)
.post(validateAuthCookie(["Admin"]), BoletosController.insertData)

router.route("/:id")
.put(validateAuthCookie(["Cliente", "Admin"]), BoletosController.updateBoletos)
.delete(validateAuthCookie(["Admin"]), BoletosController.deleteBoletos)

export default router


