const mongoose=require("mongoose")
const contactSchema=new mongoose.Schema({
    FullName:String,
    Mobile:Number,
    Email:String,
    Company:String,
    Message:String
})

module.exports=mongoose.model("contact",contactSchema)