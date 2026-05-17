import API from "./api";
import { getApiErrorMessage } from "../utils/apiError";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
}

export interface AuthResult {
  token: string;
  user: AuthUser;
}

export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}): Promise<AuthResult> => {
  try {
    const res = await API.post("/auth/register", data);
    if (!res.data?.success || !res.data?.data?.token) {
      throw new Error(res.data?.message || "Registration failed.");
    }
    return res.data.data;
  } catch (err) {
    throw new Error(getApiErrorMessage(err, "Registration failed."));
  }
};

export const loginUser = async (data: {
  email: string;
  password: string;
}): Promise<AuthResult> => {
  try {
    const res = await API.post("/auth/login", data);
    if (!res.data?.success || !res.data?.data?.token) {
      throw new Error(res.data?.message || "Login failed.");
    }
    return res.data.data;
  } catch (err) {
    throw new Error(getApiErrorMessage(err, "Login failed."));
  }
};

export const getMe = async () => {
  const res = await API.get("/auth/me");
  return res.data.data;
};
