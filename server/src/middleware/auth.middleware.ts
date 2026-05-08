import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.util.ts";
import type { JWTPayload } from "../utils/jwt.util.ts";

declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ success: false, message: "Access denied. No token provided." });
      return;
    }
//jwt always strts with bearer and then the token. so we are splitting the string and getting the token part which is after the space. if there is no token part then we are sending a 401 error response. if there is a token part then we are verifying the token and if it is valid then we are attaching the decoded payload to the req.user object and calling next() to pass control to the next middleware or route handler. if there is an error during verification then we are sending a 401 error response with appropriate message based on the error type. if there is any other error then we are sending a 500 error response with a generic message.
    const token = authHeader.split(" ")[1];

    if (!token) {
      res.status(401).json({ success: false, message: "Access denied. Token is empty." });
      return;
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "TokenExpiredError") {
        res.status(401).json({ success: false, message: "Token has expired. Please log in again." });
        return;
      }
      if (error.name === "JsonWebTokenError") {
        res.status(401).json({ success: false, message: "Invalid token. Please log in again." });
        return;
      }
    }
    res.status(500).json({ success: false, message: "Authentication failed." });
  }
};

export default authMiddleware;
//it is between reloading sand refreshing the page and it is not working properly. It is giving 500 error. I am not sure why. I have checked the code and it seems fine. I have also checked the environment variables and they are correct. I am not sure what is causing the issue.