import {Request,Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { JwtPayload } from 'jsonwebtoken'


declare global {
  namespace Express {
    interface Request {
      userId?: string
    }
  }
}


export const verifyToken = (req:Request,res:Response,next:NextFunction) => {
    const token = req.cookies.JWT
    if(!token)
        return res.status(401).send("You are not authenticated")
    jwt.verify(token,process.env.JWT_KEY!,async(error: jwt.VerifyErrors|null ,payLoad: string|JwtPayload|undefined)=>{
        if(error){
            return res.status(403).send("Token is not valid")
        }
        req.userId = (payLoad as JwtPayload).userId
        next()
    })
}                                   