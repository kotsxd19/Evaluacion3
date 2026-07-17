/*
name,
lastName,
email,
password,
isVerified,
loginAttempts,
timeOut
*/

import {Schema, model, } from "mongoose"

const ClienteSchema = new Schema({
    name:{
        type: String
    },
    lastName: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    isVerified: {
        type: Boolean
    },
    loginAttempts: {
        type: Number
    },
    timeOut: {
        type: Date
    }
})

export default model("Cliente", ClienteSchema)