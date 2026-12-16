type RuntimeEnvironment = Record<string, unknown>;

let cloudflareEnvironment: Promise<RuntimeEnvironment> | null = null;

export async function getRuntimeEnvironment(): Promise<RuntimeEnvironment> {
  if (process.env.VERCEL === "1") return process.env;

  cloudflareEnvironment ??= (async () => {
    try {
      // Keep the Cloudflare-only module out of the Vercel/Next.js bundle.
      const specifier = `cloudflare:${"workers"}`;
      const runtime = await import(specifier) as { env?: RuntimeEnvironment };
      return runtime.env ?? process.env;
    } catch {
      return process.env;
    }
  })();

  return cloudflareEnvironment;
}
