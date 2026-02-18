import generateToken from "../../../helpers/generateToken.js"
import userSchema from "../../../schemas/userSchema.js"
import bcrypt from "bcryptjs"

class authService {
    //signup
    async signup(reqData) {
        try {
            const { name, email, password } = reqData
            const isExistEmail = await userSchema.findOne({ email })
            if (isExistEmail) {
                return {
                    status: 400,
                    body: {
                        success: false,
                        message: "Email already exists"
                    }
                }
            }
            const hashedPassword = await bcrypt.hash(password, 10)

            const userData = await userSchema.insertOne({
                name, email, password: hashedPassword
            })

            //token generate
            const token = await generateToken({
              userId: userData._id,
              email: userData.email
            })
        
            const response = {
                userId: userData._id,
                name: userData.name,
                email: userData.email,
                token
            }
            
            if (userData) {
                return {
                    status: 200,
                    body: {
                        success: true,
                        message: "User registered successfully",
                        response
                    }
                }
            }
            else {
                return {
                    status: 400,
                    body: {
                        success: false,
                        message: "User not registered",
                    }
                }
            }
        } catch (error) {
            return {
                status: 500,
                body: {
                    success: false,
                    message: "Error in user signup",
                }
            }
        }

    }

    //login
    async login ( reqData ) {
         try {
            const { email, password } = reqData
            const isExistEmail = await userSchema.findOne({ email })
            if(!isExistEmail){
                return{
                    status: 400,
                    body: {
                        success: false,
                        message: "User doesn't exist"
                    }       
                }
            }
     
            const validatePassword = await bcrypt.compare(password, isExistEmail.password )
            if(!validatePassword){
                return{
                    status: 400,
                    body: {
                        success: false,
                        message: "Invalid credentials"
                    }
                }
            }
            
            const token = await generateToken({
              userId: isExistEmail._id,
              email: isExistEmail.email
            })
            const response = {
                userId: isExistEmail._id,
                name: isExistEmail.name,
                email: isExistEmail.email,
                token
            }
            if(response){
                return{
                    status: 200,
                    body: {
                        success: true,
                        message: "Login successfull",
                        response
                    }
                }
            }else{
                return{
                    status: 400,
                    body:{
                        success: false,
                        message: "Unable to login"
                    }
                }
            }

         } catch (error) {
                     return{
                    status: 500,
                    body:{
                        success: false,
                        message: "Error in login"
                    }
                }
         }

    }
}

export default authService