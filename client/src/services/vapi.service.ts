import API from "./api.ts";
import { getApiErrorMessage } from "../utils/apiError.ts";

export interface CallResult {
  callId: string;
  status: string;
  message: string;
}

export const initiateCall = async (data: {
  phone: string;
  course: string;
  topic: string;
}): Promise<CallResult> => {
  try {
    const res = await API.post("/vapi/call", {
      phoneNumber: data.phone.trim(),
      preferredCourse: data.course,
      queryTopic: data.topic,
    });

    if (!res.data?.success || !res.data?.data) {
      throw new Error(res.data?.message || "Call request failed.");
    }

    return res.data.data as CallResult;
  } catch (err) {
    throw new Error(getApiErrorMessage(err, "Failed to initiate call."));
  }
};
