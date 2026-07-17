import express, { json } from "express"
import cookieParser from "cookie-parser"
import cors from "cors"

//import ejemploRouter from "./src/Router/ejemplo.js"
import registrarClienteRouter from "./src/Router/registrerClientes.js"
import registrarAdminRouter from "./src/Router/registrerAdmin.js"
import loginClienteRouter from "./src/Router/LoginCliente.js"
import loginAdminRouter from "./src/Router/LoginAdmin.js"
import logoutRouter from "./src/Router/logout.js"
import wompiRouter from "./src/Router/wompi.js"
import BoletosRouter from "./src/Router/Boletos.js"





const app = express();

app.use(cors({
    origin:["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}))

app.use(cookieParser())

app.use(express.json())

//app.use("/api/ejemplo", ejemploRouter)
app.use("/api/registrarCliente", registrarClienteRouter)
app.use("/api/registrarAdmin", registrarAdminRouter)
app.use("/api/loginCliente", loginClienteRouter)
app.use("/api/loginAdmin", loginAdminRouter)
app.use("/api/logout", logoutRouter)
app.use("/api/wompi", wompiRouter)
app.use("/api/Boleto", BoletosRouter)


export default app