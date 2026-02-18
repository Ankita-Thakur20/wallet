import walletSchema from "../../../schemas/walletSchema.js";

class walletService {
//create wallet
  async createWallet(reqData, reqUser) {
    try {
      const userId = reqUser.userId;
      const { balance } = reqData;

      if (!userId) {
        return {
          status: 401,
          body: {
            success: false,
            message: "You need to login first",
          },
        };
      }

      const existingWallet = await walletSchema.findOne({ userId });

      if (existingWallet) {
        return {
          status: 400,
          body: {
            message: "Wallet already exists",
          },
        };
      }

      const wallet = await walletSchema.create({
        userId,
        balance: balance || 0,
      });

      return {
        status: 201,
        body: {
          success: true,
          message: "Wallet created successfully",
          wallet,
        },
      };

    } catch (error) {
      return {
        status: 500,
        body: {
          message: "Error in create wallet",
        },
      };
    }
  }

//debit wallet
async debitWallet(reqUser, reqData) {
  try {
    const userId = reqUser._id;
    const { amount } = reqData;
    const numericAmount = Number(amount);

    if (!userId) {
      return {
        status: 401,
        body: { message: "You need to login first" }
      };
    }

    if (!numericAmount || numericAmount <= 0) {
      return {
        status: 400,
        body: { message: "Invalid amount" }
      };
    }

    const wallet = await walletSchema.findOne({ userId });

    if (!wallet) {
      return {
        status: 404,
        body: { message: "Wallet not found" }
      };
    }

    if (wallet.balance < numericAmount) {
      return {
        status: 400,
        body: { message: "Insufficient balance" }
      };
    }

    wallet.balance -= numericAmount;
    await wallet.save();

    return {
      status: 200,
      body: {
        message: "Amount debited successfully",
        balance: wallet.balance
      }
    };

  } catch (error) {
    console.log("ERROR:", error);
    return {
      status: 500,
      body: { message: "Error in debit wallet" }
    };
  }
}

//credit wallet
  async creditWallet(reqUser, reqData) {
    try {
      const userId = reqUser._id;
      const { amount } = reqData;
      const numericAmount = Number(amount)

      if (!userId) {
        return {
          status: 401,
          body: { message: "Login required" }
        };
      }

      if (!numericAmount || numericAmount <= 0) {
        return {
          status: 400,
          body: { message: "Invalid amount" }
        };
      }

      const wallet = await walletSchema.findOneAndUpdate(
        { userId },
        { $inc: { balance: numericAmount } },
        { new: true }
      );

      if (!wallet) {
        return {
          status: 404,
          body: { message: "Wallet not found" }
        };
      }

      return {
        status: 200,
        body: {
          message: "Amount credited successfully",
          balance: wallet.balance
        }
      };

    } catch (error) {
      return {
        status: 500,
        body: { message: "Error in credit wallet" }
      };
    }
  }

//get wallet detail
async getWalletDetail(reqUser) {
  try {
    const userId = reqUser._id;
    if (!userId) {
      return {
        status: 401,
        body: { message: "Login required" }
      };
    }

    const wallet = await walletSchema.findOne({ userId });

    if (!wallet) {
      return {
        status: 404,
        body: { message: "Wallet not found" }
      };
    }

    return {
      status: 200,
      body: {
        message: "Wallet fetched successfully",
        balance: wallet.balance,
        wallet
      }
    };

  } catch (error) {
    console.log("ERROR:", error);
    return {
      status: 500,
      body: { message: "Error in fetching wallet details" }
    };
  }
}
}
export default walletService;
