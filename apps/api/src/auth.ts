import type { Request, Response, NextFunction } from "express";

export interface AuthedRequest extends Request {
  user?: { sub: string; email: string };
}

/**
 * The real security boundary is the API Gateway Cognito authorizer (see infra/lib/api-stack.ts) —
 * it rejects unauthenticated requests before they reach this Lambda. This middleware only *reads*
 * the already-validated claims off the request; it does not itself verify a token.
 *
 * Survey data is keyed by email (see dynamo-store.ts), so email is required, not optional — a
 * verified token without one (shouldn't happen given signInAliases: email) is treated as
 * unauthenticated rather than falling back to sub.
 *
 * Local dev: set SKIP_AUTH=true to stub in a fake user instead of requiring a real Cognito setup.
 */
export function authMiddleware(req: AuthedRequest, res: Response, next: NextFunction) {
  if (process.env.SKIP_AUTH === "true") {
    req.user = { sub: "local-dev-user", email: "dev@localhost" };
    return next();
  }

  // serverless-http (see lambda.ts) attaches the original API Gateway event at req.apiGateway.event
  const apiGatewayReq = req as Request & {
    apiGateway?: { event?: { requestContext?: { authorizer?: { claims?: Record<string, string> } } } };
  };
  const claims = apiGatewayReq.apiGateway?.event?.requestContext?.authorizer?.claims;

  if (!claims?.sub || !claims?.email) {
    return res.status(401).json({ error: "Unauthenticated" });
  }

  req.user = { sub: claims.sub, email: claims.email };
  next();
}
