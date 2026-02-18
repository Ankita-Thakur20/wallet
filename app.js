import express from "express";
import "dotenv/config"
import dbConnect from "./config/dbConfig.js";
import { auth } from "./modules/user/routes/index.js";
import { wallet } from "./modules/wallet/routes/index.js";

const PORT = process.env.PORT;

//db connection
dbConnect()

var app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/auth", auth)
//wallet
app.use("/wallet", wallet)


app.listen(PORT,(req, res, next)=>{
    console.log(`Server is listening at ${PORT}`)
})
export default app;
