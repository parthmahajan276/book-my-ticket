import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

const registerService=async({name,email,phone,password,dob})=>
{
    const user = await User.findOne({email})
    if(user)  throw new Error("user already Exist")

    const hashedPassword = await bcrypt.hash(password, 10);

    const users= await User.create({
        name,
        email,
        phone,
        password:hashedPassword,
        dob
    })

    const userObj = users.toObject()
    delete userObj.password
    return userObj
}

const loginService = async({email,password})=>{
    const user = await User.findOne({email})
    if(!user) throw new Error("user not found")
    
    const isMatch=await bcrypt.compare(password,user.password)
    
    if(!isMatch) throw new Error("invalid email or password")

    const accessToken = jwt.sign(
      {id: user._id},
      process.env.JWT_SECRET_KEY,
      {expiresIn: "1d"},
    )

    return{accessToken}
}




export {registerService , loginService}