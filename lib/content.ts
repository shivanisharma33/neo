/**
 * Copy and data for the NeoCloudz $500-credit sign-up landing page.
 * Sources: neocloudz.com and the approved page analysis (Main.dc.html).
 * Do not add metrics, testimonials, prices or claims that are not in those sources.
 */

export const SITE_URL = "https://www.neocloudz.com";
export const CONSOLE_SIGNUP = "https://console.neocloudz.com/authentication/signup";
export const CONSOLE_SIGNIN = "https://console.neocloudz.com/authentication/signin";
export const SALES_URL = `${SITE_URL}/contact?source=start&cta=request_cluster`;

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

export const HERO_POINTS = [
  "No credit card to sign up",
  "B200 and B300 instances in under 60 seconds, billed per minute",
  "Open models from $0.06 per 1M input tokens",
  "Single-tenant, zero data retention, U.S. Tier III",
];

export const STATS = [
  { value: 60, prefix: "<", suffix: " s", label: "B200 provisioning" },
  { text: "Per minute", label: "On-demand billing" },
  { value: 400, suffix: "G", label: "InfiniBand with RDMA" },
  { value: 99.99, suffix: "%", decimals: 2, label: "Operational availability" },
  { text: "Tier III", label: "U.S. data centers, TIA-942" },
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

export const STEPS = [
  { meta: "01 · 1 min", title: "Create your account", body: "Sign up with Google, Microsoft or email. No credit card." },
  { meta: "02 · Once", title: "Verify and get $500", body: "A one-time identity check unlocks your credits." },
  { meta: "03 · <60 s", title: "Launch or call", body: "Start a B200 instance, or create an API key and point your SDK at Token Factory." },
];

export const PILLARS = [
  { title: "Single-tenant by design", body: "Dedicated hardware, network isolation and zero data retention on Token Factory.", k: "isolation", v: "dedicated" },
  { title: "U.S. Tier III facilities", body: "TIA-942 Rated 3, N+1 redundant power and cooling, 24/7 monitoring. SOC 2 Type I compliant.", k: "uptime", v: "99.99%" },
  { title: "Storage that keeps up", body: "WEKA parallel filesystem: 1.4 TB/s aggregate throughput with POSIX, NFS and S3 access.", k: "throughput", v: "1.4 TB/s" },
  { title: "Energy from DigiPowerX", body: "Closed-loop cooling that saves over 90% of water, with a target PUE below 1.3.", k: "target_pue", v: "<1.3" },
];

export const PARTNERS = [
  { name: "NVIDIA", src: "/partners/nvidia.png", w: 360, h: 67 },
  { name: "Supermicro", src: "/partners/supermicro.png", w: 360, h: 183 },
  { name: "DigiPowerX", src: "/partners/digipowerx.png", w: 360, h: 66 },
];

export const FAQ = [
  { q: "Do I need a credit card?", a: "No. Sign up free; credits are added after a one-time identity verification." },
  { q: "What do the $500 credits cover?", a: "About 125 hours of NVIDIA B200 time. Credits expire 30 days after your account is created." },
  { q: "How am I billed after that?", a: "GPU instances are billed per minute; Token Factory is billed per token at the list prices above." },
  { q: "Do you keep my prompts or data?", a: "No. Token Factory runs with zero data retention on single-tenant hardware in the U.S." },
  { q: "Can I bring my own fine-tune?", a: "Yes. Dedicated endpoints serve custom LoRA adapters and checkpoints." },
  { q: "Need a full cluster?", a: "Grace Blackwell NVL72 racks scale up to 512 GPUs, with 13.8 TB of unified memory per rack." },
];

export const SOCIALS = [
  { name: "X", href: "https://x.com/Neocloudz" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/neo-cloudz/" },
  { name: "Instagram", href: "https://www.instagram.com/neocloudz/" },
  { name: "Facebook", href: "https://www.facebook.com/people/NeoCloudz/61589451923838/" },
] as const;

export const LEGAL = [
  { label: "Privacy", href: `${SITE_URL}/privacy-policy` },
  { label: "Terms", href: `${SITE_URL}/terms-of-service` },
  { label: "Cookies", href: `${SITE_URL}/cookie-policy` },
  { label: "Security", href: `${SITE_URL}/security` },
];
