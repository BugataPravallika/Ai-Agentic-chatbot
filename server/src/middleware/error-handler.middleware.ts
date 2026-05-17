import type { Request, Response, NextFunction } from "express";

const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction): void => {
  console.error("Error:", err.message);

  // Mongoose validation / duplicate email
  if (err.name === "ValidationError") {
    res.status(400).json({ success: false, message: err.message });
    return;
  }
  if (err.name === "MongoServerError" && (err as { code?: number }).code === 11000) {
    res.status(409).json({ success: false, message: "An account with this email already exists." });
    return;
  }

  const isVapiConfig = err.message.includes("Vapi configuration missing");
  const isVapiIntl = err.message.includes("cannot call this country");
  const isVapiAuth = err.message.includes("API key rejected");
  const isVapiCall = err.message.includes("Vapi call failed");

  const status = isVapiConfig
    ? 503
    : isVapiAuth
      ? 401
      : isVapiIntl
        ? 400
        : isVapiCall
          ? 502
          : 500;

  res.status(status).json({
    success: false,
    message: err.message || "Internal server error.",
  });
};

export default errorHandler;