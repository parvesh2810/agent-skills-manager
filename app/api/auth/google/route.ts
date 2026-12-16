import { connection, NextResponse } from "next/server";
import * as client from "openid-client";
import {
  getGoogleConfig,
  GOOGLE_REDIRECT_URI,
} from "@/lib/google";

export async function GET() {
  await connection();

  const config = await getGoogleConfig();

  // Generate security parameters
  const state = client.randomState();
  const nonce = client.randomNonce();

  const codeVerifier = client.randomPKCECodeVerifier();

  const codeChallenge =
    await client.calculatePKCECodeChallenge(codeVerifier);

  // Build Google authorization URL
  const authorizationUrl = client.buildAuthorizationUrl(config, {
    redirect_uri: GOOGLE_REDIRECT_URI,
    scope: "openid email profile",
    state,
    nonce,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  });

  // Create redirect response
  const response = NextResponse.redirect(authorizationUrl);

  // Store temporary OAuth values
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/api/auth/google",
    maxAge: 600,
  };

  response.cookies.set("google_state", state, cookieOptions);
  response.cookies.set("google_nonce", nonce, cookieOptions);
  response.cookies.set("google_verifier", codeVerifier, cookieOptions);

  response.headers.set("Cache-Control", "no-store");

  return response;
}