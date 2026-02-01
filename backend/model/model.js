import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
   
})

const userModel= mongoose.model("register-user", userSchema)

export default userModel

const todoSchema= new mongoose.Schema({
    name:String,
    status:String,
    priority:String,
    description:String,
    username:String,
    createdAt: Date
})

export const todoModel= mongoose.model("to-dos", todoSchema)