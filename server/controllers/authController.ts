import User from "../models/userModel";
import {sign} from 'jsonwebtoken'
import { Request,Response,NextFunction} from "express";
import {compare} from 'bcrypt'

const expirationTime = 3*24*60*60

const createToken = (email:String,userId:String) => {
    return sign({email,userId},process.env.JWT_KEY!,{expiresIn: expirationTime})
}

export const signUp = async(req:Request,res:Response,next:NextFunction) => {
    try{
        const {email,password} = req.body
        if(!email||!password)
            return res.status(400).send("Email and Password should be provided!")
        
        const user = await User.create({email,password})
        res.cookie("JWT",createToken(email,user.id),{
            maxAge:expirationTime,
            secure:false,
            sameSite:"lax",
            httpOnly: true
        }) 


        return res.status(201).json({
            user: {
            id: user.id,
            email: user.email,
            firstname: user.firstName,
            lastname: user.lastName
        }})

    }
    catch(error){
        console.log("error: ",error)
         return res.status(500).send("server crashed!")
    }
}




export const login = async(req:Request,res:Response,next:NextFunction) => {
    try{
        const {email,password} = req.body
        if(!email||!password)
            return res.status(400).send("Email and Password should be provided!")
        
        const user = await User.findOne({email})
        if(!user)
            return res.status(404).send("User with email you privided is not found!")

        const auth = await compare(password,user.password)
        if(!auth)
            return res.status(404).send("Password in not correct!")


        res.cookie("JWT",createToken(email,user.id),{
            maxAge:expirationTime,
            secure:false,
            sameSite:"lax",
            httpOnly: true
        }) 


        return res.status(200).json({
            user: {
            id: user.id,
            email: user.email,
            firstname: user.firstName,
            lastname: user.lastName
        }})

    }
    catch(error){
        console.log("error: ",error)
         return res.status(500).send("server crashed!")
    }
}



export const getUserInfo =  async(req:Request,res:Response,next:NextFunction) => {
    try{
        const userData = await User.findById(req.userId)
        if(!userData)
            return res.status(404).send("User with the given id is not found!")

        return res.status(200).json({
            id: userData.id,
            email: userData.email,
            profileSetup: userData.profileSetup,
            firstname: userData.firstName,
            lastname: userData.lastName
        })

    }
    catch(error){
        console.log("error: ",error)
         return res.status(500).send("server crashed!")
    }
}



export const updateProfile =  async(req:Request,res:Response,next:NextFunction) => {
    try{
        
        const {userId} = req
        const {firstName,lastName,color} = req.body

        if(!firstName||!lastName||color === undefined || color === null)
            return res.status(400).send("First Name,Last Name and color are required!")


        const userData = await User.findByIdAndUpdate(userId,{
            firstName,
            lastName,
            color,
            profileSetup:true
        },
        {
           returnDocument:'after',
           runValidators:true
        })

        return res.status(200).json({
            id: userData!.id,
            email: userData!.email,
            profileSetup: true,
            firstName: userData!.firstName,
            lastName: userData!.lastName,
           // color: userData!.color
        })

    }
    catch(error){
        console.log("error: ",error)
         return res.status(500).send("server crashed!")
    }
}



export const addProfileImage =  async(req:Request,res:Response,next:NextFunction) => {
    try{
        
        const {userId} = req
        const {firstName,lastName,color} = req.body

        if(!firstName||!lastName||color === undefined || color === null)
            return res.status(400).send("First Name,Last Name and color are required!")


        const userData = await User.findByIdAndUpdate(userId,{
            firstName,
            lastName,
            color,
            profileSetup:true
        },
        {
           returnDocument:'after',
           runValidators:true
        })

        return res.status(200).json({
            id: userData!.id,
            email: userData!.email,
            profileSetup: true,
            firstName: userData!.firstName,
            lastName: userData!.lastName,
           // color: userData!.color
        })

    }
    catch(error){
        console.log("error: ",error)
         return res.status(500).send("server crashed!")
    }
}

