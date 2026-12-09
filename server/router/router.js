const express=require("express")
const todo=require("../model/todo")
//create router
const router=express.Router()

//create api
router.post("/todos",async(req,res)=>{
    try{
        const {title,description}=req.body
        if(title.trim()!="" && description.trim()!=""){
            const newItem=new todo({title,description})
            await newItem.save()
            res.status(201).json({title,description})
        }else{
            res.status(404).json({message:"incorrect number of parameters"})
        }
    }catch(error){
         console.log(error)
        res.status(500).json({message:error.message})
    }
})

//fetch api
router.get("/todos",async (req,res)=>{
    try{
        const items=await todo.find()
        res.status(200).json(items)
    }catch(error){
         console.log(error)
        res.status(500).json({message:error.message})
    }
})

//update api
router.put("/todos/:id",async (req,res)=>{
    try{
        const {title,description}=req.body
        const id=req.params.id
        const updateItem=await todo.findByIdAndUpdate(id,{title,description},{new:true})
        if(!updateItem){
            return res.status(404).json({message:"item not found"})
        }
        res.status(200).json({message:"item updated successfully"})
    }catch(error){
        console.log(error)
        res.status(500).json({message:error.message})
    }
})

//delete api
router.delete("/todos/:id",async(req,res)=>{
    try{
        const id=req.params.id
        await todo.findByIdAndDelete(id)
        res.status(200).json({message:"item deleted successfully"})
    }catch(error){
        console.log(error)
        res.status(500).json({message:error.message})
    }
})

module.exports=router
