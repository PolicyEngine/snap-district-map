import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it.each([
  { name: "the default base path", basePath: undefined },
  { name: "an empty base path", basePath: "" },
])("configures direct-host redirects with $name", async ({ basePath }) => {
  vi.stubEnv("NEXT_PUBLIC_BASE_PATH", basePath);
  const { default: config } = await import("../../next.config");

  const destination = "https://www.policyengine.org/us/snap-district-map";
  const has = [
    {
      type: "header",
      key: "x-forwarded-host",
      value: "snap-district-map\\.vercel\\.app",
    },
  ];

  expect(await config.redirects?.()).toEqual([
    { source: "/", basePath: false, has, destination, permanent: true },
    { source: "/", has, destination, permanent: true },
    { source: "/:path*", has, destination: `${destination}/:path*`, permanent: true },
  ]);
});
