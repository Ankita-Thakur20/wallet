import jwt  from "jsonwebtoken"
const SECRET_KEY = process.env.SECRET_KEY

const generateToken = async ( userData )=>{
try {
    const userDetail = JSON.parse(JSON.stringify(userData))
    const token = await jwt.sign(userDetail, SECRET_KEY, { expiresIn: '1d' })
    return token

} catch (error) {
    return {
        status: 400,
        body: {
            success: false,
            message: "Error in token generation"
        }
    }
}
}

export default generateToken;