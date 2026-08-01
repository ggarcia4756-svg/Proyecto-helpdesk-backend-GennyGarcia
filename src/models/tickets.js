const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema({
    titulo:{
        type:String,
        required:true
    },
    descripcion:{
        type:String,
        required:true
    },
    categoria:{
        type:String,
        enum:["Red","Hardware","Software"]
    },
    prioridad:{
        type:String,
        enum:["Alta","Media","Baja"]
    },
    estado:{
        type:String,
        enum:["Abierto","En Progreso","Cerrado"],
        default:"Abierto"
    }
});
module.exports = mongoose.model("Ticket",TicketSchema);
