import mongoose from "mongoose";

const schema = new mongoose.Schema({
    name: {
        type: String
    },
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String,
    }  
},{
    timestamps: true
})
const userSchema = mongoose.model("user",schema)
export default userSchema;