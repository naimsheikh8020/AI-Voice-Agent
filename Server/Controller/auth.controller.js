import User from "../Models/user.model.js"
import { genToken } from "../utils/token.js";
export const googleAuth = async (req, res)=>{
  try {
    const {name, email} = req.body;
    if(!name || !email){
      return res.status(400).json({
        message: "Name and email are required"
      })
    }
    let user = await User.findOne({email})
    if(!user){
      user = await User.create({name, email})
    }
    const token = await genToken(user._id)
    res.cookie("token", token, {httpOnly: true, secure: false, sameSite: "stric", maxAge:7*24*60*60*1000} )

    return res.status(200).json(user)
  } catch (error) {
    return res.status(500).json({message:`Google Auth error ${error}`})
  }
}


export const logOut = async(req, res)=>{
  try {
    await res.clearCookie("token", {httpOnly: true, secure: false, sameSite: "stric"})
    return res.status(200).json({message: "Logout Sucessfully"})
  } catch (error) {
    return res.status(500).json({message: `Logout Failed ${error}`})
  }
}