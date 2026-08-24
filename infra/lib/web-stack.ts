import { Stack, StackProps, CfnOutput, RemovalPolicy, Duration } from "aws-cdk-lib";
import { Construct } from "constructs";
import * as s3 from "aws-cdk-lib/aws-s3";
import * as cloudfront from "aws-cdk-lib/aws-cloudfront";
import * as origins from "aws-cdk-lib/aws-cloudfront-origins";
import * as s3deploy from "aws-cdk-lib/aws-s3-deployment";
import * as path from "path";
import * as fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export class WebStack extends Stack {
  public readonly distributionDomainName: string;
  public readonly distribution: cloudfront.Distribution;

  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const bucket = new s3.Bucket(this, "WebBucket", {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: RemovalPolicy.RETAIN,
      encryption: s3.BucketEncryption.S3_MANAGED,
    });

    const distribution = new cloudfront.Distribution(this, "Distribution", {
      defaultRootObject: "index.html",
      defaultBehavior: {
        // Origin Access Control (not the deprecated OAI) — bucket stays fully private.
        origin: origins.S3BucketOrigin.withOriginAccessControl(bucket),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
      },
      // SPA routing: unknown paths (client-side router 404s) fall back to index.html with 200.
      errorResponses: [
        { httpStatus: 403, responseHttpStatus: 200, responsePagePath: "/index.html", ttl: Duration.seconds(0) },
        { httpStatus: 404, responseHttpStatus: 200, responsePagePath: "/index.html", ttl: Duration.seconds(0) },
      ],
    });

    // Deploy the built React app (apps/web/dist) if it exists at synth time. On the very first
    // `cdk deploy` (build-sequence milestone 4) apps/web/dist won't exist yet if this stack is
    // deployed before `npm run build:web` — the CI pipeline (step 6) always builds first.
    const distPath = path.join(__dirname, "../../apps/web/dist");
    if (fs.existsSync(distPath)) {
      new s3deploy.BucketDeployment(this, "DeployWebApp", {
        sources: [s3deploy.Source.asset(distPath)],
        destinationBucket: bucket,
        distribution,
        distributionPaths: ["/index.html", "/assets/*"],
      });
    }

    this.distribution = distribution;
    this.distributionDomainName = distribution.distributionDomainName;
    new CfnOutput(this, "DistributionDomainName", { value: distribution.distributionDomainName });
    new CfnOutput(this, "DistributionUrl", { value: `https://${distribution.distributionDomainName}` });
  }
}
