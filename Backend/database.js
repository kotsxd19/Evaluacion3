import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/TodoTicket")

const connection  = mongoose.connection

connection.once("open", () =>{
    console.log("DB is conected")
})


connection.on("disconnected", () =>{
    console.log("DB is disconnected")
})


connection.on("error", () =>{
    console.log("error Found" + error)
})






