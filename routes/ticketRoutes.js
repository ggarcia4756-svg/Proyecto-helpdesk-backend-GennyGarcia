const express = require("express");
const router = express.Router();

const Ticket = require("../models/Ticket");


router.get("/", async(req,res)=>{

    try{

        const tickets = await Ticket.find();

        res.json(tickets);

    }catch(error){

        res.status(500).json({
            mensaje:error.message
        });

    }

});


router.post("/", async(req,res)=>{

    try{

        const ticket = new Ticket(req.body);

        await ticket.save();

        res.json(ticket);

    }catch(error){

        res.status(400).json({
            mensaje:error.message
        });

    }

});


router.delete("/:id", async(req,res)=>{

    await Ticket.findByIdAndDelete(req.params.id);

    res.json({
        mensaje:"Ticket eliminado"
    });

});


module.exports = router;