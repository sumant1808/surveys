import { Stack, StackProps, CfnOutput, RemovalPolicy } from "aws-cdk-lib";
import { Construct } from "constructs";
import * as cognito from "aws-cdk-lib/aws-cognito";

export interface AuthStackProps extends StackProps {
  /** e.g. the deployed CloudFront domain, plus http://localhost:5173 for local dev sign-in */
  callbackUrls: string[];
  logoutUrls: string[];
}

/**
 * Cognito User Pool gating the app. Hosted UI + OAuth authorization-code grant —
 * see plan: "Auth: Simple auth ... Cognito Hosted UI + react-oidc-context".
 */
export class AuthStack extends Stack {
  public readonly userPool: cognito.UserPool;
  public readonly userPoolClient: cognito.UserPoolClient;
  public readonly userPoolDomainPrefix: string;

  constructor(scope: Construct, id: string, props: AuthStackProps) {
    super(scope, id, props);

    this.userPool = new cognito.UserPool(this, "UserPool", {
      userPoolName: "banking-capability-map",
      selfSignUpEnabled: false, // internal tool — users are provisioned by an admin, not self-registered
      signInAliases: { email: true },
      autoVerify: { email: true },
      removalPolicy: RemovalPolicy.RETAIN,
    });

    this.userPoolDomainPrefix = `bcm-${this.account}`;
    this.userPool.addDomain("HostedUiDomain", {
      cognitoDomain: { domainPrefix: this.userPoolDomainPrefix },
    });

    this.userPoolClient = this.userPool.addClient("WebClient", {
      generateSecret: false, // SPA — public client, PKCE handled by react-oidc-context
      oAuth: {
        flows: { authorizationCodeGrant: true },
        scopes: [cognito.OAuthScope.OPENID, cognito.OAuthScope.EMAIL, cognito.OAuthScope.PROFILE],
        callbackUrls: props.callbackUrls,
        logoutUrls: props.logoutUrls,
      },
    });

    new CfnOutput(this, "UserPoolId", { value: this.userPool.userPoolId });
    new CfnOutput(this, "UserPoolClientId", { value: this.userPoolClient.userPoolClientId });
    new CfnOutput(this, "UserPoolDomain", {
      value: `${this.userPoolDomainPrefix}.auth.${this.region}.amazoncognito.com`,
    });
  }
}
