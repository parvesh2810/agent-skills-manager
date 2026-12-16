import * as client from "openid-client";

export const GOOGLE_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI!;

export async function getGoogleConfig() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret || !GOOGLE_REDIRECT_URI) {
    throw new Error("Google OAuth configuration is missing");
  }

  const config = await client.discovery(
    new URL("https://accounts.google.com"),
    clientId,
    clientSecret
  );

  client.enableNonRepudiationChecks(config);

  return config;
}