// ============================================
// PURPOSE: Handle Vapi API calls for outbound calling
// ============================================

interface CallPayload {
  phoneNumber: string;
  userName: string;
  userEmail: string;
  preferredCourse?: string;
  queryTopic?: string;
}

interface VapiCallResponse {
  id: string;
  status: string;
  [key: string]: unknown;
}

/** E.164 — 10-digit numbers starting 6–9 → India (+91), else US (+1) */
export const formatPhoneE164 = (input: string): string => {
  const trimmed = input.trim();
  if (trimmed.startsWith("+")) return trimmed.replace(/\s/g, "");

  const digits = trimmed.replace(/\D/g, "");

  if (digits.length === 10) {
    if (/^[6-9]/.test(digits)) return `+91${digits}`;
    return `+1${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;

  return `+${digits}`;
};

export const initiateOutboundCall = async (payload: CallPayload): Promise<VapiCallResponse> => {
  const { phoneNumber, userName, userEmail, preferredCourse, queryTopic } = payload;

  const VAPI_API_KEY = process.env.VAPI_API_KEY?.trim().replace(/^["']|["']$/g, "");
  const VAPI_PHONE_NUMBER_ID = process.env.VAPI_PHONE_NUMBER_ID?.trim();
  const VAPI_ASSISTANT_ID = process.env.VAPI_ASSISTANT_ID?.trim();

  if (!VAPI_API_KEY || !VAPI_PHONE_NUMBER_ID || !VAPI_ASSISTANT_ID) {
    throw new Error("Vapi configuration missing. Check VAPI_API_KEY, VAPI_PHONE_NUMBER_ID, VAPI_ASSISTANT_ID in .env");
  }

  const formattedPhone = formatPhoneE164(phoneNumber);
  console.log(` Vapi outbound call → ${formattedPhone} (course: ${preferredCourse || "—"})`);

  const response = await fetch("https://api.vapi.ai/call", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${VAPI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      assistantId: VAPI_ASSISTANT_ID,
      phoneNumberId: VAPI_PHONE_NUMBER_ID,
      customer: {
        number: formattedPhone,
        name: userName,
      },
      assistantOverrides: {
        variableValues: {
          studentName: userName,
          studentEmail: userEmail || "",
          preferredCourse: preferredCourse || "Not specified",
          queryTopic: queryTopic || "General inquiry",
        },
      },
    }),
  });

  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as {
      message?: string;
      error?: string;
    };
    console.error("Vapi API Error:", errorData);

    if (response.status === 401) {
      throw new Error(
        "Vapi API key rejected. In dashboard.vapi.ai use the Private API key, restart the server after updating .env, and ensure there are no extra spaces or quotes."
      );
    }

    const msg = errorData.message || "";
    if (msg.includes("international calls") || msg.includes("Free Vapi numbers")) {
      throw new Error(
        "This phone line cannot call India yet. In Vapi, connect Twilio and enable India in Twilio Voice → Geo permissions."
      );
    }

    if (
      msg.toLowerCase().includes("unverified") ||
      msg.toLowerCase().includes("not verified") ||
      msg.toLowerCase().includes("trial")
    ) {
      throw new Error(
        `Twilio trial: verify ${formattedPhone} in Twilio Console → Phone Numbers → Verified Caller IDs, then try again.`
      );
    }

    throw new Error(msg || `Vapi call failed with status ${response.status}`);
  }

  const data = (await response.json()) as VapiCallResponse;
  console.log(` Vapi call queued: ${data.id} → ${formattedPhone} (${data.status})`);
  return data;
};