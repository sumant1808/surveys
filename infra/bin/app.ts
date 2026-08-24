import { App } from "aws-cdk-lib";
import { WebStack } from "../lib/web-stack";
import { AuthStack } from "../lib/auth-stack";
import { ApiStack } from "../lib/api-stack";

const app = new App();

new WebStack(app, "BcmWebStack");

const authStack = new AuthStack(app, "BcmAuthStack");

new ApiStack(app, "BcmApiStack", {
  userPool: authStack.userPool,
});
