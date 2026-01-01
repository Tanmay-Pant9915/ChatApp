import mongoose from "mongoose";

const Schema = new mongoose.Schema({
    senderId:{type : mongoose.Schema.Types.ObjectId , ref:'User' , required: true},
    receiverId:{type : mongoose.Schema.Types.ObjectId , ref:'User' , required: true},
    text:{type: String},
    image: {type: String,default: null},
    seen:{type: Boolean , default: false}
},{timestamps:true})

const message = mongoose.model("message",Schema);

export default message