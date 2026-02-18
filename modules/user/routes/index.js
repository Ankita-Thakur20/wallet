import  Router  from "express";
import authController from "../controller/authController.js";

const auth = Router()
const authControllerObj = new authController()

//user signup
auth.post("/signup",(req, res, next)=>{
    authControllerObj.signup(req, res, next)
})

//user login
auth.post("/login", (req, res, next)=>{
    authControllerObj.login(req, res, next)
})

export { auth }