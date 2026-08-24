import { Stack, StackProps, CfnOutput, RemovalPolicy, Duration } from "aws-cdk-lib";
import { Construct } from "constructs";
import * as cognito from "aws-cdk-lib/aws-cognito";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import * as path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Cognito User Pool gating the app — passwordless, email-OTP sign-in, self-service
 * sign-up restricted to gft.com addresses (see PreSignUp trigger below). No Hosted UI /
 * OAuth redirect: the web app calls SignUp / InitiateAuth / RespondToAuthChallenge
 * directly against this pool's public client (see apps/web/src/auth.ts).
 */
export class AuthStack extends Stack {
  public readonly userPool: cognito.UserPool;
  public readonly userPoolClient: cognito.UserPoolClient;

  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const preSignUp = new NodejsFunction(this, "PreSignUpFunction", {
      entry: path.join(__dirname, "../../apps/api/src/pre-signup.ts"),
      handler: "handler",
      runtime: lambda.Runtime.NODEJS_22_X,
      timeout: Duration.seconds(5),
    });

    this.userPool = new cognito.UserPool(this, "UserPool", {
      userPoolName: "banking-capability-map",
      selfSignUpEnabled: true, // gated to gft.com emails by the PreSignUp trigger, not open sign-up
      signInAliases: { email: true },
      autoVerify: { email: true },
      removalPolicy: RemovalPolicy.RETAIN,
      lambdaTriggers: { preSignUp },
      // Choice-based auth: Cognito requires `password: true` on the pool (see CDK docs), but the
      // client always requests EMAIL_OTP as its preferred first factor (see apps/web/src/auth.ts)
      // — end users never see or set a password. The throwaway password from SignUp is discarded.
      signInPolicy: {
        allowedFirstAuthFactors: { password: true, emailOtp: true },
      },
    });

    this.userPoolClient = this.userPool.addClient("WebClient", {
      generateSecret: false, // SPA — public client, direct API calls (no OAuth/Hosted UI)
      authFlows: { user: true }, // ALLOW_USER_AUTH — required for the EMAIL_OTP challenge
    });

    new CfnOutput(this, "UserPoolId", { value: this.userPool.userPoolId });
    new CfnOutput(this, "UserPoolClientId", { value: this.userPoolClient.userPoolClientId });
  }
}
