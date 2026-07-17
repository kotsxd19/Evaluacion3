/*
customerId,
quantity,
purchaseDate,
total,
paymentStatus,
transactonId

*/

import mongoose, {Schema, model, } from "mongoose"

const BoletosSchema = new Schema({
    customerId:{
        type:mongoose.Types.ObjectId,
        ref: "Cliente"
    },
    quantity:{
        type: Number
    },
    purchaseDate: {
        type: Date
    },
    total: {
        type: Number
    },
    paymentStatus: {
        type: String
    },
    transactonId: {
        type:mongoose.Types.ObjectId,
        ref: "wompi"
    }
})

export default model("Boletos", BoletosSchema)