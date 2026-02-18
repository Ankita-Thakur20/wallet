import Router from "express";
import walletController from "../controllers/walletController.js";
import verifyToken from "../../../middleware/jwtVerify.js";

const walletControllerObj = new walletController()

const wallet = Router()

//createWallet
wallet.post("/createWallet",verifyToken,(req, res, next)=>{
    walletControllerObj.createWallet(req, res, next)
})

//debit wallet
wallet.post("/debit", verifyToken, (req, res, next)=>{
    walletControllerObj.debitWallet(req, res, next)
})

//credit wallet
wallet.post("/credit", verifyToken, (req, res, next)=>{
    walletControllerObj.creditWallet(req, res, next)
})

//getWalletDetail
wallet.get("/walletDetail", verifyToken, (req, res, next)=>{
    walletControllerObj.getWalletDetail(req, res, next)
})

export { wallet }