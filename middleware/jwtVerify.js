import jwt from "jsonwebtoken";
import userSchema from "../schemas/userSchema.js";

const SECRET_KEY = process.env.SECRET_KEY;

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, SECRET_KEY);
    const userExist = await userSchema.findById(decoded.userId);

    if (!userExist) {
      return res.status(401).json({ message: "Invalid user" });
    }

    req.user = userExist;
    next();

  } catch (error) {
    return res.status(401).json({ message: "Token verification failed" });
  }
};

export default verifyToken;
