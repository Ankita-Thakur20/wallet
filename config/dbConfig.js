import mongoose from "mongoose";

const MONGOURI = process.env.MONGOURI
const dbConnect = async()=>{
    try {
        await mongoose.connect(MONGOURI)
        console.log("DB connection successfull")
    } catch (error) {
       return{
         status: 400,
         body:{
            success: false,
            message: "DB not connected"
         }
       }
    }
}

export default dbConnect;