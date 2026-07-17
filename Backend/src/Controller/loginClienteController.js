import bcryptjs from "bcryptjs"
import jsonwebtoken from "jsonwebtoken"

import ClienteModel from "../Models/Clientes.js"

import {config} from "../config.js"

const LoginClientesController = {};

LoginClientesController.login = async ( req, res) => {
    try{

        const {email, password} = req.body

        const userfound = await ClienteModel.findOne({email})

        if(!userfound){
            return res.status(404).json({message: "User not found"})
        }

        if(userfound.timeOut && userfound.timeOut > Date.now()){
            return res.status(403).json({message: "User blocked"})
        }

        const isMatch = await bcryptjs.compare(password, userfound.password)

        if(!isMatch){
            userfound.loginAttempts = (userfound.loginAttempts || 0) + 1

            if(userfound.loginAttempts >= 5) {
                userfound.timeOut = Date.now() + 15 * 60 * 1000;
                await userfound.save();
                return res.status(403).json({message: "Usuario bloqueado"})
            }
            await userfound.save();
            return res.status(403).json({message: "Contra incorrecta"})
        }

        userfound.loginAttempts = 0;
        userfound.timeOut = null
        await userfound.save();

        const token = jsonwebtoken.sign(
            {id: userfound._id, userType: "Cliente"},
            config.JWT.secret,
            {expiresIn: "30d"}
        )

        res.cookie("authCookie", token)

           return res.status(200).json({message: "Login exitoso"})
    }catch(error){
        return res.status(500).json({message: "Internal server error"})
    }
}

export default LoginClientesController