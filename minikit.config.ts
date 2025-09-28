const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  "http://localhost:3000";

/**
 * MiniApp configuration object. Must follow the mini app manifest specification.
 *
 * @see {@link https://docs.base.org/mini-apps/features/manifest}
 */
export const minikitConfig = {
  accountAssociation: {
    header: "eyJmaWQiOjEzNTYwNDQsInR5cGUiOiJjdXN0b2R5Iiwia2V5IjoiMHgwYTFkM0I4YmU3Zjc1MmFDNzI3ZDE2OGRiQTQzRDYzNDlBODk0ZGU0In0",
    payload: "eyJkb21haW4iOiJiYXNlLXdvcmtzaG9wLW1pbmlraXQudmVyY2VsLmFwcCJ9",
    signature: "MHg2MDUyM2ZkNGJmYWE1NTQ1ZDI0N2FkMzFkNWU2MmM0YjU4MDFmOTQ1M2VmNmJjNWE4NjIzYTA0OGRjMjljNjZiNGNiNDAxY2I3MjVmMThjOGZkNzU1YWE3ZWQ0YTc4ZWRkMjQyOTBhZGNhMDk1NDVlZTA3ODc3ZWEwMmRlZTI0ZjFj",
  },
  baseBuilder: {
    allowedAddresses: ["0x39Fad1764fF39Ba76a40Ff630e416F440787CE46"],
  },
  miniapp: {
    version: "1",
    name: " minikit-app",
    subtitle: "base-minikit",
    description: "base-workshop-minikit",
    screenshotUrls: [],
    iconUrl: `${ROOT_URL}/icon.png`,
    splashImageUrl: `${ROOT_URL}/splash.png`,
    splashBackgroundColor: "#000000",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "utility",
    tags: ["example"],
    heroImageUrl: `${ROOT_URL}/hero.png`,
    tagline: "",
    ogTitle: "",
    ogDescription: "",
    ogImageUrl: `${ROOT_URL}/hero.png`,
  },
} as const;
