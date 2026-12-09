const mongoose =require("mongoose")
async function connectDB(){
    try{
        await mongoose.connect(`${process.env.mongo_url}`)
        .then(()=>{console.log("db connected")})
    }catch(error){
        console.log(error)
    }
}
module.exports=connectDB;