import HierarchyDiagram, { type HierarchyDiagramNode } from "hierarchy-diagram";
import {
  ActionLink,
  CodeWindow,
  FadeIn,
  FeatureCard,
  SectionHeading,
  Surface,
} from "./components/marketing";

const executiveDetails = {
  "Maya Patel": [
    "Chief Executive Officer",
    "Sets product, commercial, and operating direction.",
  ],
  "Jonas Weber": [
    "Chief Product Officer",
    "Leads the product portfolio and customer experience roadmap.",
  ],
  "Arielle Brooks": [
    "VP, Revenue",
    "Owns lifecycle growth, pricing experiments, and commercial operations.",
  ],
  "Nikolai Petrov": [
    "VP, Platform",
    "Drives infrastructure, data services, and reliability investments.",
  ],
  "Design Systems": [
    "Program",
    "Shared UI foundations for faster product delivery.",
  ],
  "Customer Portal": [
    "Program",
    "Unified self-serve workflows across accounts and support.",
  ],
  "Research Ops": [
    "Program",
    "Planning and insight operations for discovery teams.",
  ],
  "Revenue Operations": [
    "Function",
    "Forecasting, handoff design, and funnel instrumentation.",
  ],
  "Lifecycle Marketing": [
    "Function",
    "Activation and retention journeys across the product.",
  ],
  "Platform Engineering": [
    "Group",
    "Deployment systems, runtime tooling, and developer workflow.",
  ],
  "Data Services": [
    "Group",
    "Warehouse pipelines, event modeling, and decision support.",
  ],
  "Analytics Enablement": [
    "Squad",
    "Self-serve metrics, semantic layers, and reporting workflows.",
  ],
  "Trust & Safety": [
    "Group",
    "Policy tooling, risk review systems, and incident operations.",
  ],
} as const;

const executiveData: HierarchyDiagramNode[] = [
  {
    label: "Maya Patel",
    className:
      "!bg-slate-950 !text-white shadow-[0_22px_55px_rgba(15,23,42,0.26)]",
    card: { borderColor: "#0f172a", borderRadius: 24, borderWidth: 1 },
    children: [
      {
        label: "Jonas Weber",
        className: "!bg-white !text-slate-950",
        children: [{ label: "Design Systems" }, { label: "Customer Portal" }],
      },
      {
        label: "Arielle Brooks",
        className: "!bg-[#fff7ed] !text-slate-950",
        card: { borderColor: "#fdba74" },
        children: [{ label: "Revenue Operations" }],
      },
      {
        label: "Nikolai Petrov",
        className: "!bg-[#ecfeff] !text-slate-950",
        card: { borderColor: "#67e8f9" },
        children: [
          { label: "Platform Engineering" },
          { label: "Data Services" },
        ],
      },
    ],
  },
];

const profileDirectory = {
  "root.0": {
    role: "VP Product",
    location: "Copenhagen",
    accent: "Portfolio lead",
    avatar: "https://i.pravatar.cc/160?img=32",
  },
  "root.0.0": {
    role: "Director, Growth",
    location: "Berlin",
    accent: "Acquisition",
    avatar: "https://i.pravatar.cc/160?img=12",
  },
  "root.0.0.0": {
    role: "Lifecycle Lead",
    location: "Lisbon",
    accent: "Activation",
    avatar: "https://i.pravatar.cc/160?img=47",
  },
  "root.0.0.0.0": {
    role: "CRM Strategist",
    location: "Oslo",
    accent: "Retention",
    avatar: "https://i.pravatar.cc/160?img=53",
  },
  "root.0.1": {
    role: "Director, Experience",
    location: "Madrid",
    accent: "Customer journey",
    avatar: "https://i.pravatar.cc/160?img=5",
  },
  "root.0.2": {
    role: "Content Design Lead",
    location: "Amsterdam",
    accent: "Narrative systems",
    avatar: "https://i.pravatar.cc/160?img=14",
  },
  "root.0.2.0": {
    role: "Research Manager",
    location: "Stockholm",
    accent: "Insights",
    avatar: "https://i.pravatar.cc/160?img=23",
  },
  "root.0.2.1": {
    role: "Service Designer",
    location: "Helsinki",
    accent: "Journey mapping",
    avatar: "https://i.pravatar.cc/160?img=41",
  },
  "root.0.2.2": {
    role: "UX Writer",
    location: "Dublin",
    accent: "Product language",
    avatar: "https://i.pravatar.cc/160?img=28",
  },
  "root.1": {
    role: "VP Operations",
    location: "London",
    accent: "Delivery lead",
    avatar: "https://i.pravatar.cc/160?img=61",
  },
  "root.1.0": {
    role: "Ops Manager",
    location: "Prague",
    accent: "Planning",
    avatar: "https://i.pravatar.cc/160?img=37",
  },
  "root.1.1": {
    role: "Support Lead",
    location: "Warsaw",
    accent: "Service desk",
    avatar: "https://i.pravatar.cc/160?img=45",
  },
  "root.1.1.0": {
    role: "Escalation Manager",
    location: "Tallinn",
    accent: "Critical response",
    avatar: "https://i.pravatar.cc/160?img=52",
  },
} as const;

const profileData: HierarchyDiagramNode[] = [
  {
    label: "Elena Park",
    children: [
      {
        label: "Milo Chen",
        children: [{ label: "Priya Singh" }],
      },
      { label: "Camila Torres" },
    ],
  },
  {
    label: "Marcus Hale",
    children: [
      {
        label: "Ines Costa",
        children: [{ label: "Rami Saleh" }],
      },
      { label: "Tara Novak" },
    ],
  },
];

const deliveryData: HierarchyDiagramNode[] = [
  {
    label: "Launch readiness",
    className: "!bg-slate-900 !text-white",
    children: [
      {
        label: "Core product",
        className: "!bg-white !text-slate-950",
        card: { borderColor: "#38bdf8" },
        children: [
          { label: "Checkout metrics" },
          {
            label: "Audit feed",
            children: [{ label: "Search index" }],
          },
          { label: "Usage exports" },
        ],
      },
      {
        label: "Enablement",
        className: "!bg-white !text-slate-950",
        card: { borderColor: "#f59e0b" },
        children: [{ label: "Templates" }, { label: "Guided setup" }],
      },
      {
        label: "Compliance",
        className: "!bg-white !text-slate-950",
        card: { borderColor: "#34d399" },
        children: [
          { label: "Permissions" },
          {
            label: "Regional review",
            children: [{ label: "Germany sign-off" }],
          },
        ],
      },
    ],
  },
];

const deliveryDetails = {
  "Launch readiness": {
    status: "Tracking",
    note: "Single view of launch work across product, enablement, and compliance.",
    metric: "18 days",
  },
  "Core product": {
    status: "Build",
    note: "Feature work and instrumentation still moving in parallel.",
    metric: "3 streams",
  },
  "Checkout metrics": {
    status: "Shipped",
    note: "Dashboard baseline published",
    metric: "100%",
  },
  "Audit feed": {
    status: "Staged",
    note: "Search and export layers are being finalized before rollout.",
    metric: "2 tasks",
  },
  "Search index": {
    status: "Build",
    note: "Keyword and actor filters under implementation.",
    metric: "74%",
  },
  "Usage exports": {
    status: "Build",
    note: "CSV and API export parity in progress",
    metric: "74%",
  },
  Enablement: {
    status: "Design",
    note: "Launch materials and setup flows are converging into one track.",
    metric: "2 teams",
  },
  Templates: {
    status: "Design",
    note: "Pattern library aligning with onboarding flows",
    metric: "v2",
  },
  "Guided setup": {
    status: "Build",
    note: "Progressive setup experience under implementation",
    metric: "62%",
  },
  Compliance: {
    status: "Review",
    note: "Approval path is deeper than the other tracks and still on schedule.",
    metric: "4 checks",
  },
  Permissions: {
    status: "Staged",
    note: "Phased rollout to enterprise customers",
    metric: "3 cohorts",
  },
  "Regional review": {
    status: "Legal",
    note: "Country-specific requirements are being validated before launch.",
    metric: "1 region",
  },
  "Germany sign-off": {
    status: "Pending",
    note: "Final approval is blocked on one contract addendum.",
    metric: "1 blocker",
  },
} as const;

const componentProps = [
  {
    name: "data",
    type: "HierarchyDiagramNode[]",
    detail:
      "Required nested node array. Supports multiple root nodes at the top level.",
  },
  {
    name: "loading",
    type: "ReactNode",
    detail: "Optional placeholder content while data is still being prepared.",
  },
  {
    name: "line",
    type: "HierarchyDiagramLineOptions",
    detail: "Controls connector color, width, corner radius, and border style.",
  },
  {
    name: "card",
    type: "HierarchyDiagramCardOptions",
    detail:
      "Sets shared node card border, radius, background, text color, and font weight.",
  },
  {
    name: "layout",
    type: "HierarchyDiagramLayoutOptions",
    detail:
      "Adjusts overall tree padding and spacing between sibling branches.",
  },
  {
    name: "nodeClassName",
    type: "string",
    detail: "Applies the same className to every rendered node card.",
  },
  {
    name: "renderNode",
    type: "(args) => ReactNode",
    detail:
      "Replaces the default label rendering with fully custom node content.",
  },
  {
    name: "validateData",
    type: "boolean",
    detail:
      "Enables runtime validation when hierarchy data comes from APIs or plain JavaScript.",
  },
  {
    name: "validate",
    type: "boolean",
    detail: "Backward-compatible alias for validateData.",
  },
  {
    name: "...divProps",
    type: "HTMLAttributes<HTMLDivElement>",
    detail:
      "Standard wrapper props such as className, style, id, and data attributes are passed through.",
  },
] as const;

const nodeFields = [
  {
    name: "id",
    type: "React.Key",
    detail:
      "Optional stable key for a node when you do not want to rely on the generated path.",
  },
  {
    name: "label",
    type: "ReactNode",
    detail:
      "The visible node content used by default, or the source content for custom rendering.",
  },
  {
    name: "children",
    type: "HierarchyDiagramNode[]",
    detail: "Optional nested children for deeper branches.",
  },
  {
    name: "className",
    type: "string",
    detail:
      "Per-node className override for custom backgrounds, text colors, or shadows.",
  },
  {
    name: "card",
    type: "HierarchyDiagramCardOptions",
    detail:
      "Per-node card override for border, radius, background, color, and font weight.",
  },
] as const;

const logoSrc = `${import.meta.env.BASE_URL}hierarchy-icon.svg`;

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[rgba(248,250,252,0.92)] shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a
            className="flex min-w-0 items-center gap-3 text-slate-950"
            href="#top"
          >
            <img
              alt=""
              aria-hidden="true"
              className="h-10 w-10 shrink-0 rounded-2xl shadow-[0_12px_20px_rgba(3,105,161,0.24)]"
              src={logoSrc}
            />
            <span className="grid min-w-0">
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                React package
              </span>
              <span className="truncate text-base font-semibold">
                Hierarchy Diagram
              </span>
            </span>
          </a>

          <div className="flex items-center gap-3">
            <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 md:flex">
              <a
                className="transition-colors hover:text-slate-950"
                href="#install"
              >
                Install
              </a>
              <a
                className="transition-colors hover:text-slate-950"
                href="#examples"
              >
                Examples
              </a>
              <a
                className="transition-colors hover:text-slate-950"
                href="#props"
              >
                Props
              </a>
            </nav>
            <a
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:border-slate-400 hover:bg-slate-50"
              href="https://github.com/drexxdk/hierarchy-diagram"
              rel="noreferrer"
              target="_blank"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 pb-8 pt-6 sm:px-8 sm:pb-10 sm:pt-8">
        <section
          className="scroll-mt-24 grid gap-8 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start"
          id="top"
        >
          <FadeIn className="grid min-w-0 gap-6" delay={0.04}>
            <div className="inline-flex w-fit items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-sky-800">
              Build cleaner hierarchy diagrams with React
            </div>
            <div className="grid gap-4">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-slate-950 sm:text-6xl">
                A polished hierarchy diagram component for org charts, profile
                maps, and delivery reviews.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                Data-driven by default, easy to customize, and flexible enough
                to render anything from restrained org cards to rich profile
                tiles with images.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ActionLink href="#install" variant="primary">
                Get started
              </ActionLink>
              <ActionLink
                href="https://github.com/drexxdk/hierarchy-diagram"
                variant="secondary"
              >
                View on GitHub
              </ActionLink>
            </div>
          </FadeIn>

          <FadeIn className="min-w-0" delay={0.12}>
            <CodeWindow
              title="Install via package manager"
              code={`npm install hierarchy-diagram\n# or\nyarn add hierarchy-diagram\n# or\npnpm add hierarchy-diagram`}
              caption="Use the package defaults for clean diagrams, then add renderNode or per-node card overrides where you want more expression."
            />
          </FadeIn>
        </section>

        <section
          className="scroll-mt-24 grid gap-4 pb-10 sm:grid-cols-3"
          id="customize"
        >
          {[
            [
              "Data-driven API",
              "Nested objects define the hierarchy while the package owns the markup and connector geometry.",
            ],
            [
              "Consistent overrides",
              "Use className, card, and renderNode to create stronger card treatments without rewriting structure.",
            ],
            [
              "Composable output",
              "The same component can present org charts, profile maps, team rosters, and status reviews with a consistent visual system.",
            ],
          ].map(([title, description], index) => (
            <FadeIn delay={0.05 * (index + 1)} key={title}>
              <FeatureCard title={title} description={description} />
            </FadeIn>
          ))}
        </section>

        <FadeIn delay={0.08}>
          <Surface
            className="mb-10 overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(241,245,249,0.92))] p-6 sm:p-8 scroll-mt-24"
            id="install"
          >
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div className="grid min-w-0 gap-4">
                <SectionHeading
                  eyebrow="Get started"
                  title="Install it once, then start with plain nested data"
                  description="The default setup is intentionally small: install the package, pass a tree of labels, and let the component handle card layout and connector lines. Reach for custom rendering only when the content needs richer cards."
                />
              </div>

              <div className="grid min-w-0 gap-4">
                <CodeWindow
                  title="Quick start"
                  code={`import HierarchyDiagram from "hierarchy-diagram";

const data = [
  {
    label: "Platform",
    children: [
      { label: "Design systems" },
      { label: "Data services" },
    ],
  },
];

<HierarchyDiagram data={data} />;`}
                />
              </div>
            </div>
          </Surface>
        </FadeIn>

        <section className="scroll-mt-24 grid gap-8" id="examples">
          <FadeIn delay={0.05}>
            <SectionHeading
              eyebrow="Examples"
              title="Different shapes, different depths, same component"
              description="These examples cover uneven org charts, mixed-depth profile maps, and review trees with both wide and narrow branches so you can see how the package behaves beyond one repeated layout."
            />
          </FadeIn>

          <FadeIn delay={0.08}>
            <Surface className="p-6 sm:p-8">
              <SectionHeading
                eyebrow="Example 01"
                title="Asymmetric org chart with uneven reporting lines"
                description="This version stays close to a classic org chart, but the branches are intentionally uneven so the structure reads like a real leadership tree instead of a perfect demo grid."
                className="pb-6"
              />
              <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-[radial-gradient(circle_at_top,rgba(224,242,254,0.8),transparent_48%),linear-gradient(180deg,#f8fafc,#eef2ff)] p-5 sm:p-8">
                <HierarchyDiagram
                  data={executiveData}
                  line={{ color: "#94a3b8", width: 2, radius: 18 }}
                  card={{
                    border: true,
                    borderColor: "#cbd5e1",
                    borderRadius: 22,
                    borderWidth: 1,
                  }}
                  layout={{ padding: 12, separator: 16 }}
                  nodeClassName="bg-white px-1 text-slate-950 shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
                  renderNode={({ node, path }) => {
                    const detail =
                      executiveDetails[
                        node.label as keyof typeof executiveDetails
                      ];
                    const isDarkCard = path === "root.0";

                    if (!detail) {
                      return node.label;
                    }

                    return (
                      <div className="grid w-36 gap-1 text-left sm:w-40">
                        <span
                          className={[
                            "text-[0.65rem] font-semibold uppercase tracking-[0.22em]",
                            isDarkCard ? "text-slate-300" : "text-slate-500",
                          ].join(" ")}
                        >
                          {detail[0]}
                        </span>
                        <div
                          className={[
                            "text-sm font-semibold sm:text-[0.95rem]",
                            isDarkCard ? "text-white" : "text-slate-950",
                          ].join(" ")}
                        >
                          {node.label}
                        </div>
                        <span
                          className={[
                            "text-xs leading-5",
                            isDarkCard ? "text-slate-300" : "text-slate-500",
                          ].join(" ")}
                        >
                          {detail[1]}
                        </span>
                      </div>
                    );
                  }}
                />
              </div>
            </Surface>
          </FadeIn>

          <FadeIn delay={0.12}>
            <Surface className="p-6 sm:p-8">
              <SectionHeading
                eyebrow="Example 02"
                title="Two top-level teams in one diagram"
                description="The component also supports multiple root nodes, so you can render separate teams or parallel groups in the same diagram while still mixing shallow and deep branches inside each one. This version stays compact enough to fit without horizontal scrolling on larger screens."
                className="pb-6"
              />
              <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-[linear-gradient(180deg,#f8fafc,#ecfeff)] p-5 sm:p-8">
                <HierarchyDiagram
                  data={profileData}
                  line={{ color: "#cbd5e1", width: 2, radius: 20 }}
                  card={{
                    border: true,
                    borderColor: "#dbeafe",
                    borderRadius: 26,
                    borderWidth: 1,
                  }}
                  layout={{ padding: 12, separator: 16 }}
                  nodeClassName="bg-white/90 text-slate-950 shadow-[0_18px_40px_rgba(14,116,144,0.08)] backdrop-blur-sm"
                  renderNode={({ node, path }) => {
                    const profile =
                      profileDirectory[path as keyof typeof profileDirectory];

                    if (!profile) {
                      return node.label;
                    }

                    return (
                      <div className="flex w-40 items-center gap-2 text-left sm:w-44">
                        <img
                          alt={String(node.label)}
                          className="h-9 w-9 rounded-2xl object-cover shadow-[0_10px_22px_rgba(15,23,42,0.14)]"
                          src={profile.avatar}
                        />
                        <div className="grid gap-0.5">
                          <div className="text-sm font-semibold leading-5 text-slate-950">
                            {node.label}
                          </div>
                          <div className="text-xs font-medium text-slate-500">
                            {profile.role}
                          </div>
                          <div className="flex flex-wrap gap-2 pt-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                            <span>{profile.location}</span>
                            <span className="text-cyan-600">
                              {profile.accent}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
              </div>
            </Surface>
          </FadeIn>

          <FadeIn delay={0.16}>
            <Surface className="p-6 sm:p-8">
              <SectionHeading
                eyebrow="Example 03"
                title="Program review with wide and deep branches"
                description="The package also works for status-heavy trees where one stream fans out, another stays shallow, and another runs through a deeper approval path. This example intentionally keeps a roomier layout and demonstrates the recommended pattern for smaller screens: place the diagram inside a horizontal scroll container instead of compressing node content."
                className="pb-6"
              />
              <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-[linear-gradient(180deg,#0f172a,#111827)] p-5 sm:p-8">
                <HierarchyDiagram
                  data={deliveryData}
                  line={{ color: "#64748b", width: 2, radius: 18 }}
                  card={{
                    border: true,
                    borderColor: "#1e293b",
                    borderRadius: 20,
                    borderWidth: 1,
                  }}
                  layout={{ padding: 16, separator: 22 }}
                  nodeClassName="bg-white text-slate-950 shadow-[0_18px_45px_rgba(2,6,23,0.35)]"
                  renderNode={({ node, path }) => {
                    const detail =
                      deliveryDetails[
                        node.label as keyof typeof deliveryDetails
                      ];
                    const isLightCard = path !== "root.0";

                    if (!detail) {
                      return node.label;
                    }

                    return (
                      <div className="grid min-w-56 gap-2 text-left">
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className={[
                              "text-sm font-semibold",
                              isLightCard ? "text-slate-950" : "text-white",
                            ].join(" ")}
                          >
                            {node.label}
                          </div>
                          <span
                            className={[
                              "rounded-full px-2 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em]",
                              isLightCard
                                ? "bg-sky-100 text-sky-700"
                                : "bg-white/10 text-sky-200",
                            ].join(" ")}
                          >
                            {detail.status}
                          </span>
                        </div>
                        <div
                          className={[
                            "text-xs leading-5",
                            isLightCard ? "text-slate-600" : "text-slate-300",
                          ].join(" ")}
                        >
                          {detail.note}
                        </div>
                        <div
                          className={[
                            "text-sm font-semibold",
                            isLightCard
                              ? "text-emerald-600"
                              : "text-emerald-300",
                          ].join(" ")}
                        >
                          {detail.metric}
                        </div>
                      </div>
                    );
                  }}
                />
              </div>
              <p className="pt-4 text-sm leading-6 text-slate-600">
                For narrower layouts, keep richer node designs readable by
                preserving card width and letting the wrapper scroll
                horizontally.
              </p>
            </Surface>
          </FadeIn>
        </section>

        <section className="scroll-mt-24 grid gap-6 pb-10" id="props">
          <FadeIn delay={0.05}>
            <SectionHeading
              eyebrow="Props"
              title="Everything you can configure"
              description="The component API stays compact, but it covers the core layout controls, shared styling hooks, runtime validation, and per-node overrides needed for production use."
            />
          </FadeIn>

          <FadeIn delay={0.08}>
            <Surface className="p-6 sm:p-8">
              <div className="pb-6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Component props
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {componentProps.map((prop) => (
                  <div
                    className="rounded-[1.25rem] border border-slate-200 bg-white/90 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
                    key={prop.name}
                  >
                    <div className="flex flex-wrap items-baseline gap-3">
                      <div className="font-mono text-sm font-semibold text-slate-950">
                        {prop.name}
                      </div>
                      <div className="font-mono text-xs text-slate-500">
                        {prop.type}
                      </div>
                    </div>
                    <p className="pt-3 text-sm leading-6 text-slate-600">
                      {prop.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Surface>
          </FadeIn>

          <FadeIn delay={0.12}>
            <Surface className="p-6 sm:p-8">
              <div className="pb-6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Node fields
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {nodeFields.map((field) => (
                  <div
                    className="rounded-[1.25rem] border border-slate-200 bg-white/90 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
                    key={field.name}
                  >
                    <div className="flex flex-wrap items-baseline gap-3">
                      <div className="font-mono text-sm font-semibold text-slate-950">
                        {field.name}
                      </div>
                      <div className="font-mono text-xs text-slate-500">
                        {field.type}
                      </div>
                    </div>
                    <p className="pt-3 text-sm leading-6 text-slate-600">
                      {field.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Surface>
          </FadeIn>
        </section>

        <FadeIn className="py-10" delay={0.12}>
          <Surface className="grid gap-4 px-6 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                Open source
              </div>
              <div className="pt-2 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
                Use it freely, customize it deeply, and ship it in real
                products.
              </div>
              <p className="pt-2 text-sm leading-6 text-slate-600">
                Code licensed MIT. Package source and issue tracking live in one
                repository.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ActionLink
                href="https://github.com/drexxdk/hierarchy-diagram"
                variant="primary"
              >
                GitHub repo
              </ActionLink>
              <ActionLink href="#top" variant="secondary">
                Back to top
              </ActionLink>
            </div>
          </Surface>
        </FadeIn>
      </main>
    </div>
  );
}
