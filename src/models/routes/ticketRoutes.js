const express = require("express");

const router = express.Router();

const Ticket = require("../models/Ticket");


// GET todos los tickets

router.get("/", async(req,res)=>{

    const tickets = await Ticket.find();

    res.json(tickets);

});


// GET por ID

router.get("/:id", async(req,res)=>{

    const ticket = await Ticket.findById(req.params.id);

    res.json(ticket);

});



// POST crear ticket

router.post("/", async(req,res)=>{

    const nuevoTicket = new Ticket(req.body);

    await nuevoTicket.save();

    res.json(nuevoTicket);

});



// PUT actualizar ticket

router.put("/:id",async(req,res)=>{


    const ticketActualizado =
    await Ticket.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );


    res.json(ticketActualizado);


});



// DELETE eliminar

router.delete("/:id",async(req,res)=>{

    await Ticket.findByIdAndDelete(req.params.id);

    res.json({
        mensaje:"Ticket eliminado"
    });


});


module.exports=router;