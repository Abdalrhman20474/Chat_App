import { Router} from "express";
import { signUp , login , updateProfile, addProfileImage } from "../controllers/authController.js";
import { getUserInfo } from "../controllers/authController.js";
import { verifyToken } from "../middlewares/authMiddleWare.js";


const authRoutes = Router()

authRoutes.post('/signUp',signUp)
authRoutes.post('/login',login)
authRoutes.get('/user-info',verifyToken,getUserInfo)
authRoutes.post('/update-profile',verifyToken,updateProfile)
authRoutes.post('/add-profile-image', verifyToken , addProfileImage)


export default authRoutes