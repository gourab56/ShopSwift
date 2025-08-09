import asynHandler from "../utils/asynHandler.js";
import ApiError from "../utils/apierror.js";
import Apiresponse from "../utils/Apiresponse.js";
import { User } from "../models/user.models.js";


 const getCurrentUser=asynHandler(async(req,res)=>{
    const user=await User.findById(req.user._id).select("-password -refreshToken");
    if(!user){
        throw new ApiError(400,"user not found")
    }
    res.status(200).json(new Apiresponse(200,user,"user detail match"))
})
//update user profile
const updateUserProfile=asynHandler(async(req,res)=>{
    const{username,fullname}=req.body;
    const user=await User.findById(req.user._id);
    if(!user){
        throw new ApiError(402,"user update not possible")
    }
    if(fullname){ user.fullname=fullname}
    if(username){user.username=username}

    await user.save({validateBeforeSave:false})
const updateUser = await User.findById(user._id).select("-password -refreshToken");
    res.status(200).json(new Apiresponse(200,updateUser,"profile updated successfully"))

});
export {
    getCurrentUser,updateUserProfile
}