import { Stack, StackProps, CfnOutput, Duration, RemovalPolicy } from "aws-cdk-lib";
import { Construct } from "constructs";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import * as cognito from "aws-cdk-lib/aws-cognito";
import * as path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export interface ApiStackProps extends StackProps {
  /**
   * Pass the Cognito User Pool to gate every route with a Cognito authorizer.
   * Omit for the first deploy (build-sequence milestone 4: "deploy without auth gate")
   * — routes are open until this is supplied, then milestone 5 redeploys with it set.
   */
  userPool?: cognito.IUserPool;
}

export class ApiStack extends Stack {
  public readonly apiUrl: string;

  constructor(scope: Construct, id: string, props?: ApiStackProps) {
    super(scope, id, props);

    // Single-table design — see apps/api/src/dynamo-store.ts for the PK/SK scheme.
    const table = new dynamodb.Table(this, "AssessmentTable", {
      partitionKey: { name: "PK", type: dynamodb.AttributeType.STRING },
      sortKey: { name: "SK", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.RETAIN,
    });

    const fn = new NodejsFunction(this, "ApiFunction", {
      entry: path.join(__dirname, "../../apps/api/src/lambda.ts"),
      handler: "handler",
      runtime: lambda.Runtime.NODEJS_22_X,
      memorySize: 256,
      timeout: Duration.seconds(10),
      environment: {
        TABLE_NAME: table.tableName,
        // Mirrors the local-dev bypass (see apps/api/src/auth.ts): open until AuthStack/userPool
        // is wired in (build-sequence milestone 5), then the real Cognito authorizer takes over
        // and this flips to "false" — API Gateway rejects unauthenticated requests before the
        // Lambda even runs at that point, this env var just keeps the two milestones consistent.
        SKIP_AUTH: props?.userPool ? "false" : "true",
      },
      bundling: {
        // shared package is a workspace dep imported by source path (see @bcm/shared package.json
        // "main"/"types" pointing at src/index.ts) — esbuild needs it externalized-off (bundled in).
        sourceMap: true,
      },
    });
    table.grantReadWriteData(fn);

    const api = new apigateway.RestApi(this, "Api", {
      restApiName: "banking-capability-map-api",
      deployOptions: { stageName: "prod" },
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ["Content-Type", "Authorization"],
      },
    });

    const integration = new apigateway.LambdaIntegration(fn);

    let authorizer: apigateway.CognitoUserPoolsAuthorizer | undefined;
    if (props?.userPool) {
      authorizer = new apigateway.CognitoUserPoolsAuthorizer(this, "CognitoAuthorizer", {
        cognitoUserPools: [props.userPool],
      });
    }

    const methodOptions: apigateway.MethodOptions | undefined = authorizer
      ? { authorizer, authorizationType: apigateway.AuthorizationType.COGNITO }
      : undefined;

    const assessment = api.root.addResource("assessment");
    assessment.addMethod("GET", integration, methodOptions);

    const dashboard = api.root.addResource("dashboard");
    dashboard.addMethod("GET", integration, methodOptions);

    const domains = api.root.addResource("domains");
    const domain = domains.addResource("{domainId}");

    const horizon = domain.addResource("horizon");
    horizon.addMethod("PUT", integration, methodOptions);

    const capabilities = domain.addResource("capabilities");
    const capability = capabilities.addResource("{capabilityId}");
    const maturity = capability.addResource("maturity");
    maturity.addMethod("PATCH", integration, methodOptions);

    this.apiUrl = api.url;
    new CfnOutput(this, "ApiUrl", { value: api.url });
  }
}
