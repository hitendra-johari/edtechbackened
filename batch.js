const { BatchType } = require("mongodb")
const mongoose=require("mongoose")
const batchSchema=new mongoose.Schema({
    CourseName:String,
    Faculty:String,
    Date:String,
    Time:String,
    ModeOfTrainging:String,
    BatchType:String,
    Meeting:String
})
module.exports=mongoose.model("batch",batchSchema)