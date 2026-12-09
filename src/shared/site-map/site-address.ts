type Environment = Readonly<Record<string, string | undefined>>;

const localServer = "http://localhost:3000";

const siteDomain = "https://bottega-ui.dev";

function withoutTrailingSlash(address: string) {
  return address.endsWith("/") ? address.slice(0, -1) : address;
}

function configuredAddress(environment: Environment) {
  if (environment.SITE_ADDRESS) return environment.SITE_ADDRESS;

  return environment.VERCEL ? siteDomain : localServer;
}

export function siteAddressFrom(environment: Environment) {
  return withoutTrailingSlash(configuredAddress(environment));
}

export const siteAddress = siteAddressFrom(process.env);
