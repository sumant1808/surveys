import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
  RespondToAuthChallengeCommand,
  SignUpCommand,
  UserNotFoundException,
} from "@aws-sdk/client-cognito-identity-provider";

const REGION = import.meta.env.VITE_COGNITO_REGION;
const CLIENT_ID = import.meta.env.VITE_COGNITO_CLIENT_ID;
const ALLOWED_DOMAIN = "@gft.com";

const client = new CognitoIdentityProviderClient({ region: REGION });

export interface AuthTokens {
  idToken: string;
  accessToken: string;
  refreshToken: string;
}

const SESSION_KEY = "bcm.auth.tokens";

export function loadStoredTokens(): AuthTokens | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthTokens) : null;
  } catch {
    return null;
  }
}

export function storeTokens(tokens: AuthTokens) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(tokens));
  } catch {
    // sessionStorage unavailable (e.g. private mode) — session just won't survive a refresh
  }
}

export function clearTokens() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

export function isAllowedEmail(email: string): boolean {
  return email.toLowerCase().endsWith(ALLOWED_DOMAIN);
}

/** Meets the pool's default password policy — never seen or used by the person signing in;
 *  the account they get is authenticated via email-OTP (see requestEmailCode/submitEmailCode). */
function randomThrowawayPassword(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  const b64 = btoa(String.fromCharCode(...bytes)).replace(/[+/=]/g, "x");
  return `Aa1!${b64}`;
}

/**
 * Kicks off passwordless sign-in for an email: creates the account on first-ever sign-in
 * (PreSignUp Lambda trigger, see infra/lib/auth-stack.ts, rejects non-gft.com addresses and
 * auto-confirms), then requests an email-OTP challenge. Returns the Cognito session token
 * needed by submitEmailCode.
 */
export async function requestEmailCode(email: string): Promise<string> {
  if (!isAllowedEmail(email)) {
    throw new Error(`Sign-in is restricted to ${ALLOWED_DOMAIN} email addresses`);
  }

  try {
    return await initiateEmailOtp(email);
  } catch (err) {
    if (err instanceof UserNotFoundException) {
      await client.send(
        new SignUpCommand({
          ClientId: CLIENT_ID,
          Username: email,
          Password: randomThrowawayPassword(),
          UserAttributes: [{ Name: "email", Value: email }],
        })
      );
      return initiateEmailOtp(email);
    }
    throw err;
  }
}

async function initiateEmailOtp(email: string): Promise<string> {
  const res = await client.send(
    new InitiateAuthCommand({
      AuthFlow: "USER_AUTH",
      ClientId: CLIENT_ID,
      AuthParameters: { USERNAME: email, PREFERRED_CHALLENGE: "EMAIL_OTP" },
    })
  );
  if (!res.Session) {
    throw new Error("Cognito did not return a challenge session");
  }
  return res.Session;
}

/** Submits the code the user received by email; on success returns tokens to store. */
export async function submitEmailCode(email: string, code: string, session: string): Promise<AuthTokens> {
  const res = await client.send(
    new RespondToAuthChallengeCommand({
      ClientId: CLIENT_ID,
      ChallengeName: "EMAIL_OTP",
      Session: session,
      ChallengeResponses: { USERNAME: email, EMAIL_OTP_CODE: code },
    })
  );
  const result = res.AuthenticationResult;
  if (!result?.IdToken || !result.AccessToken || !result.RefreshToken) {
    throw new Error("Sign-in did not complete — no tokens returned");
  }
  return { idToken: result.IdToken, accessToken: result.AccessToken, refreshToken: result.RefreshToken };
}
