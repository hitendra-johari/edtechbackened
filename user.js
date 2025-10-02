const mongoose=require("mongoose")
const userSchema=new mongoose.Schema({
    username: { type: String, unique: true },
    Mobile:String,
    Email:String,
    password:String
})
module.exports=mongoose.model("user",userSchema)

// const mongoose=require("mongoose")
// const userSchema=new mongoose.Schema({
//     name:String
// })

// module.exports = mongoose.model("user",userSchema)