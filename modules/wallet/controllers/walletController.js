import walletService from "../services/walletService.js";

const walletServiceObj = new walletService()

class walletController {
    async createWallet(req, res, next){
    const returnData = await walletServiceObj.createWallet( req.user, req.body )
    return res.status(returnData.status).json(returnData.body)
    }

    //debit wallet
    async debitWallet(req, res, next){
        const returnData = await walletServiceObj.debitWallet( req.user, req.body)
        return res.status(returnData.status).json(returnData.body)
    }

    //credit wallet
    async creditWallet(req, res, next){
        const returnData = await walletServiceObj.creditWallet( req.user, req.body )
        return res.status(returnData.status).json(returnData.body)
    }

    //wallet detail
    async getWalletDetail(req, res, next){
        const returnData = await walletServiceObj.getWalletDetail( req.user )
        return res.status(returnData.status).json(returnData.body)
    }
}
export default walletController; 