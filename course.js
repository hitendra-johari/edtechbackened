const mongoose=require("mongoose")
const courseSchema=new mongoose.Schema({
    FullName:String,
    Mobile:String,
    Email:String,
})
module.exports=mongoose.model("course",courseSchema)