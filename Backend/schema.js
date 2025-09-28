const mongoose=require('mongoose')

const userSchema= new mongoose.Schema({
   notes: { type: String, required: true },
   done: { type: Boolean, default: false },
},
{timestamps:true}  // auto-manages createdAt and updatedAt
)

const Note=mongoose.model('notes',userSchema) //notes is our MongoDB collection name used here to store data
module.exports=Note