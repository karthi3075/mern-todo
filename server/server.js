const express=require("express")
const connectDB=require("./config/db")
const router=require("./router/router")
const dotenv=require("dotenv")
const cors=require("cors")
const app=express()

app.use(express.json())
dotenv.config()

//connect database
connectDB()

//handle cors
app.use(cors())

//api
app.use("/project",router)


//run express server
app.listen(3000,()=>{
    console.log("server is running")
})