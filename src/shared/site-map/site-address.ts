type Environment = Readonly<Record<string, string | undefined>>;

const localServer = "http://localhost:3000";

function withoutTrailingSlash(address: string) {
  return address.endsWith("/") ? address.slice(0, -1) : address;
}

function configuredAddress(environment: Environment) {
  if (environment.SITE_ADDRESS) return environment.SITE_ADDRESS;

  const productionDomain = environment.VERCEL_PROJECT_PRODUCTION_URL;

  return productionDomain ? `https://${productionDomain}` : localServer;
}

export function siteAddressFrom(environment: Environment) {
  return withoutTrailingSlash(configuredAddress(environment));
}

export const siteAddress = siteAddressFrom(process.env);
