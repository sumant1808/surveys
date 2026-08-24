# banking-capability-map

Repo: https://github.com/sumant1808/surveys
Local path: `~/claude/banking-capability-map/`

## What it is

Survey web app — banking sector capability map & maturity assessment across 12
hardcoded banking domains (retail, corp, lending, abl, trade, wealth, capmkt, am,
payments, risk, + others — see `packages/shared/src/seed.ts`). Users rate each
capability's maturity (High/Medium/Low) and each domain's horizon (Near-term/
Mid-term/Long-term), plus view an aggregate dashboard.

Live URL: https://d2m0ck6sjt1pdx.cloudfront.net

## Architecture

- Monorepo, npm workspaces: `apps/web` (React+Vite+TanStack Query), `apps/api`
  (Express on Lambda via serverless-http), `packages/shared` (zod schemas + seed
  data), `infra` (CDK, TypeScript).
- Infra = 3 CDK stacks, deployed in order: `BcmAuthStack` → `BcmApiStack` →
  `BcmWebStack`. Deploy via `npx cdk deploy <StackName> --require-approval never`
  from `infra/`. **`cdk deploy` is blocked by the Claude Code auto-mode classifier
  — the user has to run it themselves; I can build/typecheck/synth but not deploy.**
- Data: DynamoDB single-table, `PK = USER#<email>`, `SK = DOMAIN#<id>#CAPABILITY#<id>`
  or `DOMAIN#<id>#META` (horizon). Each user has their own full survey — edits
  overwrite their own item, not shared. `GET /dashboard` scans + aggregates as
  distribution counts (not average) per domain, across all users.
- Auth: Cognito passwordless email-OTP (`USER_AUTH` flow, `PREFERRED_CHALLENGE:
  EMAIL_OTP`), self-service sign-up gated to `@gft.com` addresses only via a
  PreSignUp Lambda trigger (`apps/api/src/pre-signup.ts`) that also auto-confirms.
  No Hosted UI / OAuth redirect — custom in-app login screen
  (`apps/web/src/components/LoginPage.tsx`) calls Cognito's API directly via
  `@aws-sdk/client-cognito-identity-provider` (`apps/web/src/auth.ts`). Sign-up uses
  a random throwaway password the user never sees (Cognito requires `password: true`
  as an allowed first factor even though the app never surfaces one).
  Tokens stored in `sessionStorage` (`apps/web/src/AuthContext.tsx`), attached as
  Bearer id-token via `setAuthHeaderProvider` in `apps/web/src/api.ts`. API Gateway
  has a Cognito authorizer on every route.

## Key files

- `infra/bin/app.ts` — stack wiring
- `infra/lib/{auth,api,web}-stack.ts`
- `apps/api/src/{app,auth,store,dynamo-store,pre-signup}.ts`
- `apps/web/src/{auth,AuthContext,api,App}.tsx`
- `apps/web/src/components/{LoginPage,DashboardPanel,TopBar,TabBar,DomainPanel,OverviewPanel}.tsx`
- `packages/shared/src/{seed,schema}.ts` — 12 domains, capabilities, zod schemas,
  `DashboardResponse`/`AssessmentResponse` types shared frontend+backend

## Env (not committed — gitignored)

`apps/web/.env.production.local`:
```
VITE_API_URL=https://7ifbak4dgg.execute-api.eu-west-2.amazonaws.com/prod
VITE_COGNITO_REGION=eu-west-2
VITE_COGNITO_USER_POOL_ID=eu-west-2_3vBpPLBwM
VITE_COGNITO_CLIENT_ID=68i6c8fbgb2mcmtn1pb0oj0nvg
```
Regenerate the Cognito values from `BcmAuthStack` outputs if the stack is ever
torn down and redeployed (`UserPoolId`, `UserPoolClientId`).

AWS: account `270269786793`, region `eu-west-2`.

## Status (2026-08-24)

DONE — passwordless login + per-user survey data + aggregate dashboard shipped
and deployed. All 12 API tests pass (`npm run test:api`), full workspace
typecheck clean (`npm run typecheck`).

## Deploy sequence (for next session / redeploys)

1. `cd infra && npx cdk deploy BcmAuthStack BcmApiStack --require-approval never`
   (user runs this)
2. Copy `UserPoolId`/`UserPoolClientId`/`ApiUrl` outputs into
   `apps/web/.env.production.local`
3. `npm run build:web` (from repo root)
4. `cd infra && npx cdk deploy BcmWebStack --require-approval never` (user runs this)

## Open TODOs / gotchas

- No SES configured — Cognito sends the OTP email via its own default (limited
  quota) sender. Fine for an internal tool at current scale; if volume grows,
  configure Cognito email via SES.
- `getDashboard()` does a full table Scan — fine at current scale (~115
  capability items × N users), switch to per-domain Query/GSI if it grows large.
- No admin/de-provisioning flow — any `@gft.com` email can self-register;
  there's no way to remove a user's access short of deleting them in the
  Cognito console.
