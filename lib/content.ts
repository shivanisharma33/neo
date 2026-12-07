/**
 * Copy and data for the NeoCloudz landing page (offer: spend $500, get $500 in credits).
 * Sources: neocloudz.com and approved client copy.
 * Do not add metrics, testimonials, prices or claims that are not in those sources.
 */

export const SITE_URL = "https://www.neocloudz.com";
export const CONSOLE_SIGNUP = "https://console.neocloudz.com/authentication/signup";
export const CONSOLE_SIGNIN = "https://console.neocloudz.com/authentication/signin";
export const SALES_URL = `${SITE_URL}/contact?source=start&cta=request_cluster`;

/** In-page navigation (header + footer). */
export const SECTIONS = [
  { label: "About", href: "#about" },
  { label: "Models", href: "#models" },
  { label: "Get started", href: "#get-started" },
] as const;

export type Model = {
  name: string;
  vendor: string;
  use: string;
  tag: "Reasoning" | "General" | "Coding" | "Vision" | "Small" | "Agents";
  ctx: string;
  ttft: number;
  input: number;
  output: number;
  cached: number;
};

/** Token Factory list prices, USD per 1M tokens; TTFT = median time to first token (ms). */
export const MODELS: Model[] = [
  { name: "Nemotron 3 Ultra 550B", vendor: "NVIDIA", use: "Reasoning, flagship", tag: "Reasoning", ctx: "256K", ttft: 104, input: 0.63, output: 3.13, cached: 0.2 },
  { name: "Qwen3.8 27B", vendor: "Qwen", use: "Business assistants", tag: "General", ctx: "32K", ttft: 117, input: 0.4, output: 2.4, cached: 0.03 },
  { name: "GLM-5.3 Flash", vendor: "zai-org", use: "Coding assistance", tag: "Coding", ctx: "32K", ttft: 200, input: 0.15, output: 0.5, cached: 0.06 },
  { name: "Kimi-VL-A3B-Thinking", vendor: "Moonshot AI", use: "Vision-language", tag: "Vision", ctx: "128K", ttft: 91, input: 0.2, output: 0.8, cached: 0.04 },
  { name: "Gemma 3 1B IT", vendor: "Google", use: "Small, high throughput", tag: "Small", ctx: "32K", ttft: 104, input: 0.1, output: 0.1, cached: 0 },
  { name: "Nemotron 3.5 Lightning 30B", vendor: "NVIDIA", use: "Workflow agents", tag: "Agents", ctx: "128K", ttft: 138, input: 0.06, output: 0.16, cached: 0.02 },
];

export const CAPABILITIES = [
  {
    label: "GPU as a Service",
    title: "On-demand Blackwell GPUs",
    body: "NVIDIA B200 and B300 in under 60 seconds, up to dedicated GB200 NVL72 racks. Root access, no shared tenancy, billed per minute.",
    href: `${SITE_URL}/gpu-as-a-service`,
  },
  {
    label: "Token Factory",
    title: "Managed AI inference",
    body: "Open models on dedicated Blackwell behind an OpenAI-compatible API, with streaming, tool calling and zero data retention.",
    href: `${SITE_URL}/token-factory`,
  },
  {
    label: "Infrastructure",
    title: "Built for production",
    body: "Tier III U.S. data centers, InfiniBand networking, WEKA storage and energy-optimized power from DigiPowerX.",
    href: `${SITE_URL}/about`,
  },
];

export const STATS = [
  { value: "<60s", label: "B200 provisioning" },
  { value: "400G", label: "InfiniBand" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "Tier III", label: "U.S. data centers" },
];

export const PARTNERS = [
  { name: "NVIDIA", src: "/partners/nvidia.png", w: 360, h: 67 },
  { name: "Supermicro", src: "/partners/supermicro.png", w: 360, h: 183 },
  { name: "DigiPowerX", src: "/partners/digipowerx.png", w: 360, h: 66 },
];

export const SIGNUP_POINTS = [
  "Access NVIDIA B200 and B300 instances",
  "Create an account with Google, Microsoft or email",
  "Per-minute GPU billing and per-token inference pricing",
];

export const SOCIALS = [
  { name: "X", href: "https://x.com/Neocloudz" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/neo-cloudz/" },
  { name: "Instagram", href: "https://www.instagram.com/neocloudz/" },
  { name: "Facebook", href: "https://www.facebook.com/people/NeoCloudz/61589451923838/" },
] as const;

/* Footer (restored design): link groups mirroring neocloudz.com */
export type NavItem = { label: string; href: string; badge?: string };
export type NavGroup = { label: string; href: string; children?: NavItem[] };

/** Mirrors the header navigation on neocloudz.com exactly (labels, order, targets). */
export const NAV: NavGroup[] = [
  {
    label: "Products",
    href: `${SITE_URL}/products`,
    children: [
      { label: "Token Factory", href: `${SITE_URL}/token-factory`, badge: "Beta" },
      { label: "AI Factory as a Service", href: `${SITE_URL}/ai-factory-as-a-service` },
      { label: "GPU as a Service", href: `${SITE_URL}/gpu-as-a-service` },
      { label: "ML as a Service", href: `${SITE_URL}/ml-as-a-service` },
      { label: "Managed Kubernetes", href: `${SITE_URL}/products#k8s` },
      { label: "AI Storage", href: `${SITE_URL}/products#storage` },
    ],
  },
  {
    label: "Solution",
    href: `${SITE_URL}/solution`,
    children: [
      { label: "AI Model Training", href: `${SITE_URL}/solution#training` },
      { label: "AI Inference & Deployment", href: `${SITE_URL}/solution#inference` },
      { label: "Rendering & Simulation", href: `${SITE_URL}/solution#rendering` },
      { label: "Research & Experimentation", href: `${SITE_URL}/solution#research` },
    ],
  },
  { label: "Enterprise", href: `${SITE_URL}/enterprise` },
  {
    label: "Company",
    href: `${SITE_URL}/about`,
    children: [
      { label: "About Us", href: `${SITE_URL}/about#overview` },
      { label: "Career", href: `${SITE_URL}/career` },
      { label: "Contact Us", href: `${SITE_URL}/contact` },
    ],
  },
];

export const STEPS = [
  { meta: "01 · 1 min", title: "Create your account", body: "Sign up with Google, Microsoft or email, then launch a B200 in under 60 seconds." },
  { meta: "02 · Your $500", title: "Spend $500", body: "Run GPUs at published, per-minute prices." },
  { meta: "03 · +$500", title: "Get $500 in credits", body: "We match your spend with $500 in credits: about 125 more hours of B200 time." },
];

export const LEGAL = [
  { label: "Privacy", href: `${SITE_URL}/privacy-policy` },
  { label: "Terms", href: `${SITE_URL}/terms-of-service` },
  { label: "Cookies", href: `${SITE_URL}/cookie-policy` },
  { label: "Security", href: `${SITE_URL}/security` },
];

