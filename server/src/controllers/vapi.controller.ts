import type { Request, Response, NextFunction } from "express";
import User from "../models/user.model.ts";
import { initiateOutboundCall } from "../services/vapi.service.ts";

// POST /api/vapi/call — Protected
export const startCall = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { phoneNumber, preferredCourse, queryTopic } = req.body;

    if (!phoneNumber || String(phoneNumber).trim().length < 10) {
      res.status(400).json({ success: false, message: "Valid phone number is required." });
      return;
    }

    const currentUser = req.user;
    if (!currentUser?.userId) {
      res.status(401).json({ success: false, message: "Not authenticated." });
      return;
    }

    const user = await User.findById(currentUser.userId).select("name email");
    if (!user) {
      res.status(404).json({ success: false, message: "User not found." });
      return;
    }

    const result = await initiateOutboundCall({
      phoneNumber: String(phoneNumber).trim(),
      userName: user.name,
      userEmail: user.email,
      preferredCourse: preferredCourse || "our programs",
      queryTopic: queryTopic || "General inquiry",
    });

    res.status(200).json({
      success: true,
      data: {
        callId: result.id,
        status: result.status || "queued",
        message:
          "Call queued. Answer within 30 seconds (often a +1 US number). " +
          "Twilio trial: number must be verified. Enable India in Twilio Voice → Geo permissions.",
      },
    });
  } catch (error) {
    next(error);
  }
};
