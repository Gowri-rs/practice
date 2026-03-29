const express = require('express') ;
const router = express.Router();
const feedbackModel = require('../models/feedbackModels')

router.get("/", async(req,res) =>{
     try {
        const data = await feedbackModel.find();
        res.json(data)
     } catch (error) {
        res.status(500).json({message:'Error fetching data' ,error})
     }
})

router.post("/add", async(req,res)=>{
    try {
        const data = new feedbackModel(req.body);
        await data.save()
        res.send("added")
        
    } catch (error) {
        res.status(500).json({message:'Error adding data' ,error})
    }
})

router.get("/:id" , async(req,res) =>{
    try {
        const data = await feedbackModel.findById(req.params.id);
        res.send(data)
    } catch (error) {
        res.status(500).json({message:'Error fetching data' ,error})
    }
})

router.put("/:id" , async(req,res) =>{
    try {
        await feedbackModel.findByIdAndUpdate(req.params.id, req.body)
        
        res.send("updated")
    } catch (error) {
        res.status(500).json({message:'Error updating data' ,error})
    }
})

router.delete("/:id" , async (req,res) => {
    try {
        await feedbackModel.findByIdAndDelete(req.params.id);
        res.send('deleted')
    } catch (error) {
        res.status(500).json({message:'Error deleting data' ,error})
        
    }
})

module.exports = router;