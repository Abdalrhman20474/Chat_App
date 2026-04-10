import mongoose from "mongoose";
import {genSalt,hash} from 'bcrypt'
import { NextFunction } from "express";

const userSchema = new mongoose.Schema({
    email: {
      type: String,
      required: [true,"Email is required"],
      unique: true
    },
    password: {
      type: String,
      required: [true,"Email is required"]
    },
    firstName: {
      type: String,
      required: false
    },
    lastName: {
      type: String,
      required: false
    },
    image: {
      type: String,
      required: false
    },
    profileSetup: {
        type: Boolean,
        default: false 
    }
})


userSchema.pre("save", async function(){
    const salt = await genSalt()
    this.password = await hash(this.password,salt)
})



const User = mongoose.model("User",userSchema)
export default User