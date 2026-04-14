import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        maxLength:15,
        minLength:2,
        trim:true,
        required:[true,"name is required"],
    },
    email:{
        type: String,
        lowercase:true,
        unique:true,
        trim:true,
        required:[true,"email is required"]
    },
    phone:{
        type:String,
        required:[true,"phone.no is required"]
    },
    password:{
        type:String,
        minLength:6,
        required:[true,"password is required"]
    },
    dob:{
        type:Date,
        required:[true,"date of birth is required"]
    }
},{timestamps:true})


export default mongoose.model("User",userSchema);