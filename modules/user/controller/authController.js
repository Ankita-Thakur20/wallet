import authService from "../service/authService.js";

const authServiceObj = new authService()

class authController{
    async signup(req, res, next){
      const returnData = await authServiceObj.signup(req.body)
      return res.status(returnData.status).json(returnData.body)
    }

    async login(req, res, next){
      const returnData = await authServiceObj.login(req.body)
      return res.status(returnData.status).json(returnData.body)
    }
}

export default authController;