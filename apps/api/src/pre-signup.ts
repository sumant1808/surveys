import type { PreSignUpTriggerHandler } from "aws-lambda";

const ALLOWED_DOMAIN = "@gft.com";

/**
 * Cognito PreSignUp trigger (see infra/lib/auth-stack.ts). Gates self-service sign-up to
 * gft.com email addresses only, and auto-confirms the user so the very next step — native
 * email-OTP sign-in — works immediately without a separate "check your email to verify"
 * step blocking the flow.
 */
export const handler: PreSignUpTriggerHandler = async (event) => {
  const email = (event.request.userAttributes.email ?? "").toLowerCase();
  if (!email.endsWith(ALLOWED_DOMAIN)) {
    throw new Error(`Sign-up is restricted to ${ALLOWED_DOMAIN} email addresses`);
  }

  event.response.autoConfirmUser = true;
  event.response.autoVerifyEmail = true;
  return event;
};
