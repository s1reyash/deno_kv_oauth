// Copyright 2023-2024 the Deno authors. All rights reserved. MIT license.
import type { OAuth2ClientConfig } from "@cmd-johnson/oauth2-client";
import { getRequiredEnv } from "./get_required_env.ts";

/**
 * Returns the OAuth configuration for LinkedIn.
 *
 * Requires `--allow-env[=LINKEDIN_CLIENT_ID,LINKEDIN_CLIENT_SECRET]` permissions
 * and environment variables:
 * 1. `LINKEDIN_CLIENT_ID`
 * 2. `LINKEDIN_CLIENT_SECRET`
 *
 * @example Usage
 * ```ts
 * import { createLinkedInOAuthConfig } from "jsr:@deno/kv-oauth";
 *
 * const oauthConfig = createLinkedInOAuthConfig({
 *   redirectUri: "http://localhost:8000/callback",
 *   scope: ["openid", "profile", "email"],
 * });
 * ```
 *
 * @see {@link https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow}
 */
export function createLinkedInOAuthConfig(
  config: {
    /** @see {@linkcode OAuth2ClientConfig.redirectUri} */
    redirectUri: string;
    /** @see {@linkcode OAuth2ClientConfig.defaults.scope} */
    scope: string | string[];
  },
): OAuth2ClientConfig {
  return {
    clientId: getRequiredEnv("LINKEDIN_CLIENT_ID"),
    clientSecret: getRequiredEnv("LINKEDIN_CLIENT_SECRET"),
    authorizationEndpointUri: "https://www.linkedin.com/oauth/v2/authorization",
    tokenUri: "https://www.linkedin.com/oauth/v2/accessToken",
    redirectUri: config.redirectUri,
    defaults: { scope: config.scope },
  };
}
