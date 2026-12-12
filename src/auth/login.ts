import { BACKEND_URL } from "@/environment";
import axios from "axios";
import { saveSession } from "./session";

const CLIENT_ID = "UniFlowCRM_App";
const SCOPE = "UniFlowCRM";

type TokenResponse = {
  access_token?: string;
  expires_in?: number;
  token_type?: string;
  refresh_token?: string;
  scope?: string;
};

const encode = (value: string) => encodeURIComponent(value);

export async function login(
  userNameOrEmailAddress: string,
  password: string,
): Promise<void> {
  const body = [
    ["grant_type", "password"],
    ["client_id", CLIENT_ID],
    ["username", userNameOrEmailAddress],
    ["password", password],
    ["scope", SCOPE],
  ]
    .map(([key, value]) => `${encode(key)}=${encode(value)}`)
    .join("&");

  const { data } = await axios.post<TokenResponse>(
    `${BACKEND_URL.replace(/\/+$/, "")}/connect/token`,
    body,
    {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    },
  );

  if (!data.access_token) {
    throw new Error("The server did not return an access token.");
  }

  await saveSession(data.access_token, data.expires_in);
}

export function loginErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      { error?: string; error_description?: string } | undefined;

    if (data?.error_description) return data.error_description;
    if (data?.error) return data.error;

    if (error.response?.status === 400 || error.response?.status === 401) {
      return "Invalid username or password.";
    }

    if (!error.response) {
      return "Couldn't reach the server. Check your connection.";
    }
  }

  if (error instanceof Error && error.message) return error.message;

  return "Something went wrong. Please try again.";
}
