import { NextRequest, NextResponse } from "next/server";
import * as client from "openid-client";
import {
  getGoogleConfig,
  GOOGLE_REDIRECT_URI,
} from "@/lib/google";
import { prisma } from "@/lib/prisma";
import { generateToken, setAuthCookie } from "@/lib/auth";

function finishCallback(message: string, status: number) {
  const response = NextResponse.json(
    { message },
    { status }
  );

  return clearGoogleCookies(response);
}

function clearGoogleCookies(response: NextResponse) {
  const cookieNames = [
    "google_state",
    "google_nonce",
    "google_verifier",
  ];

  for (const name of cookieNames) {
    response.cookies.set(name, "", {
      path: "/api/auth/google",
      maxAge: 0,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
  }

  response.headers.set("Cache-Control", "no-store");

  return response;
}

export async function GET(request: NextRequest) {
  // 1. Read temporary OAuth cookies
  const state = request.cookies.get("google_state")?.value;
  const nonce = request.cookies.get("google_nonce")?.value;
  const codeVerifier =
    request.cookies.get("google_verifier")?.value;

  if (!state || !nonce || !codeVerifier) {
    return finishCallback("Login attempt expired", 400);
  }

  let claims;

  try {
    // 2. Get Google configuration
    const config = await getGoogleConfig();

    const callbackUrl = new URL(GOOGLE_REDIRECT_URI);
    callbackUrl.search = request.nextUrl.search;

    // 3. Exchange authorization code for tokens
    const tokens = await client.authorizationCodeGrant(
      config,
      callbackUrl,
      {
        expectedState: state,
        expectedNonce: nonce,
        pkceCodeVerifier: codeVerifier,
        idTokenExpected: true,
      }
    );

    // 4. Extract verified Google identity
    claims = tokens.claims();
  } catch {
    return finishCallback("Google authentication failed", 400);
  }

  // 5. Validate required identity information
  if (
    !claims?.sub ||
    typeof claims.email !== "string" ||
    claims.email_verified !== true
  ) {
    return finishCallback("Google identity verification failed", 401);
  }

  const googleSubject = claims.sub;
  const email = claims.email;
  const name =
    typeof claims.name === "string"
      ? claims.name
      : email.split("@")[0];

  try {
    // 6. Find an existing Google user
    const findUser = () => prisma.user.findUnique({
      where: {
        googleSubject
      },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });

    let user = await findUser();

    // 7. Create a new Google user if necessary
    if (!user) {
      await prisma.user.createMany({
        data: [
          {
            googleSubject,
            email,
            name,
          },
        ],
        skipDuplicates: true,
      });

      user = await findUser();
    }

    // 8. Handle an existing email account
    if (!user) {
      return finishCallback(
        "Please sign in with your existing login method.",
        409
      );
    }

    // 9. Generate application JWT
    const token = await generateToken(user);

    // 10. Redirect to dashboard
    const response = NextResponse.redirect(
      new URL("/dashboard", GOOGLE_REDIRECT_URI)
    );

    // 11. Set authentication cookie
    setAuthCookie(response, token);

    // 12. Clear temporary OAuth cookies
    clearGoogleCookies(response);

    return response;

  } catch {
    return finishCallback("Could not start your session", 500);
  }
}