import { App } from "aws-cdk-lib";
import { WebStack } from "../lib/web-stack";
import { AuthStack } from "../lib/auth-stack";
import { ApiStack } from "../lib/api-stack";

const app = new App();

// Deploy order matches the plan's build sequence:
//   milestone 4: WebStack + ApiStack (no auth), first live URL.
//   milestone 5: pass -c enableAuth=true to also deploy AuthStack and gate ApiStack behind it.
const enableAuth = app.node.tryGetContext("enableAuth") === "true";

const webStack = new WebStack(app, "BcmWebStack");

let authStack: AuthStack | undefined;
if (enableAuth) {
  authStack = new AuthStack(app, "BcmAuthStack", {
    callbackUrls: ["http://localhost:5173", `https://${webStack.distributionDomainName}`],
    logoutUrls: ["http://localhost:5173", `https://${webStack.distributionDomainName}`],
  });
}

new ApiStack(app, "BcmApiStack", {
  userPool: authStack?.userPool,
});
