"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Copy,
  ExternalLink,
  Info,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";

type Fragment = {
  name: string;
  png_path: string;
  svg_path: string;
  description: string;
  order: number;
};

const fragments: Fragment[] = [
  {
    name: "claude-code",
    png_path: "claude-code.png",
    svg_path: "claude-code.svg",
    description:
      "People often see this sentence at the beginning of replies in Claude Code.",
    order: 0,
  },
  {
    name: "safeclaw",
    png_path: "safeclaw.png",
    svg_path: "safeclaw.svg",
    description:
      "龙虾千万条，安全第一条。配置不规范，系统两行泪。Countless lobsters, safety rule first. Messy configs, a system in pools (of tears).",
    order: 1,
  },
  {
    name: "qwen-ditto",
    png_path: "qwen-ditto.png",
    svg_path: "qwen-ditto.svg",
    description:
      "The Qwen models have made a massive contribution to the open-source community. Since you can see its influence in so many open-source projects, it reminds me a bit of Ditto! And yeah, you caught me, I’ve definitely been playing a lot of Pokopia lately.",
    order: 2,
  },
  {
    name: "distillation",
    png_path: "distillation.png",
    svg_path: "distillation.svg",
    description: "Hey bro! You up? There’s a new Claude model out...",
    order: 3,
  },
  {
    name: "soul-md",
    png_path: "soul-md.png",
    svg_path: "soul-md.svg",
    description: "Do Soulers dream of digital soul.md?",
    order: 4,
  },
  {
    name: "anthropic-wanted",
    png_path: "anthropic-wanted.png",
    svg_path: "anthropic-wanted.svg",
    description:
      "Wanted: Anyone with a Pinyin name. Penalty for being caught: A full refund.",
    order: 5,
  },
  {
    name: "apple-intelligence-delay",
    png_path: "apple-intelligence-delay.png",
    svg_path: "apple-intelligence-delay.svg",
    description:
      "It’s been almost a year since its announcement, and Apple Intelligence is still unavailable in mainland China. iPhone users in China consistently see the small footnote: ‘Apple Intelligence launch date subject to regulatory approval.’",
    order: 6,
  },
  {
    name: "deepseek-aha",
    png_path: "deepseek-aha.png",
    svg_path: "deepseek-aha.svg",
    description:
      "DeepSeek immersed itself in the RL bathtub, and as mathematical formulas spilled out, it exclaimed, ‘Wait, wait. Wait. That’s an aha moment I can flag here.’",
    order: 7,
  },
  {
    name: "rag-dead-alive",
    png_path: "rag-dead-alive.png",
    svg_path: "rag-dead-alive.svg",
    description: "RAG is dead, and alive, and dead again, and alive again.",
    order: 8,
  },
  {
    name: "vibe-pr",
    png_path: "vibe-pr.png",
    svg_path: "vibe-pr.svg",
    description: "These massive pull requests often contain LLM collaboration.",
    order: 9,
  },
  {
    name: "pliny",
    png_path: "pliny.png",
    svg_path: "pliny.svg",
    description: "TIME100 AI 2025, Pliny the Liberator made the cut. Wait, what?",
    order: 10,
  },
  {
    name: "coming-weeks",
    png_path: "coming-weeks.png",
    svg_path: "coming-weeks.svg",
    description: "The longest time in the world.",
    order: 11,
  },
  {
    name: "google-translate",
    png_path: "google-translate.png",
    svg_path: "google-translate.svg",
    description:
      "If you use Google Translate to translate ‘LLM’ and ‘PNG’ into Chinese, you will only get the results ‘Master of Laws’ and ‘Papua New Guinea’.",
    order: 12,
  },
  {
    name: "ai-domain",
    png_path: "ai-domain.png",
    svg_path: "ai-domain.svg",
    description: "The .ai domain is part of Anguilla’s fiscal revenue.",
    order: 13,
  },
  {
    name: "bg-indigo-500",
    png_path: "bg-indigo-500.png",
    svg_path: "bg-indigo-500.svg",
    description: "You should ask Adam Wathan, the founder and CEO of Tailwind.",
    order: 14,
  },
  {
    name: "human-coded",
    png_path: "human-coded.png",
    svg_path: "human-coded.svg",
    description: "Humans make mistakes, but that’s why we are human.",
    order: 15,
  },
  {
    name: "tab",
    png_path: "tab.png",
    svg_path: "tab.svg",
    description: "Human can press tab.",
    order: 16,
  },
  {
    name: "anthropic",
    png_path: "anthropic.png",
    svg_path: "anthropic.svg",
    description:
      "As LLMs have advanced, token prices have been falling, except for Anthropic’s Claude series.",
    order: 17,
  },
  {
    name: "grok",
    png_path: "grok.png",
    svg_path: "grok.svg",
    description: "Even without Ani, Grok is still popular on X.",
    order: 18,
  },
  {
    name: "deepseek",
    png_path: "deepseek.png",
    svg_path: "deepseek.svg",
    description:
      "The Chinese in the image means ‘Thinking... Oh shit, the user is completely pissed off.’ As you can see, DeepSeek model is very popular in China.",
    order: 19,
  },
  {
    name: "ollama",
    png_path: "ollama.png",
    svg_path: "ollama.svg",
    description:
      "When Ollama released its desktop application, a Chinese X user asked in Chinese, ‘What took you so long?’ Ollama replied with an authentic Chinese response.",
    order: 20,
  },
  {
    name: "agents-md",
    png_path: "agents-md.png",
    svg_path: "agents-md.svg",
    description:
      "AGENTS.md, like fire, always existed until discovered by humans.",
    order: 21,
  },
  {
    name: "pelican",
    png_path: "pelican.png",
    svg_path: "pelican.svg",
    description:
      "Simon Willison often uses ‘pelican-riding-a-bicycle’ to test SVG generation.",
    order: 22,
  },
  {
    name: "yc",
    png_path: "yc.png",
    svg_path: "yc.svg",
    description:
      "Perhaps because of FOMO, YC has invested in many AI-related companies.",
    order: 23,
  },
  {
    name: "gemini",
    png_path: "gemini.png",
    svg_path: "gemini.svg",
    description: "Who doesn’t love Gemini’s free tier?",
    order: 24,
  },
  {
    name: "gpt-trademark",
    png_path: "gpt-trademark.png",
    svg_path: "gpt-trademark.svg",
    description:
      "OpenAI once tried to register the GPT trademark but was rejected.",
    order: 25,
  },
  {
    name: "closeai",
    png_path: "closeai.png",
    svg_path: "closeai.svg",
    description:
      "I don’t think GPT-OSS was launched for the contribution of the open-source community, but rather to appease CloseAI criticism.",
    order: 26,
  },
  {
    name: "ghibli",
    png_path: "ghibli.png",
    svg_path: "ghibli.svg",
    description:
      "GPT-4o and later image tools pushed Ghibli-style output into an internet media frenzy.",
    order: 27,
  },
  {
    name: "strawberry",
    png_path: "strawberry.png",
    svg_path: "strawberry.svg",
    description:
      "Now everyone basically doesn’t let AI count how many r’s are in strawberries.",
    order: 28,
  },
  {
    name: "bouncing-ball-test",
    png_path: "bouncing-ball-test.png",
    svg_path: "bouncing-ball-test.svg",
    description:
      "Bouncing-ball-test is also one of the recurring LLM coding ability tests.",
    order: 29,
  },
  {
    name: "mlx",
    png_path: "mlx.png",
    svg_path: "mlx.svg",
    description: "MLX is my Mac’s savior.",
    order: 30,
  },
];

const navPopovers = [
  {
    label: "Wall*",
    title: "Hanging on the wall",
    copy: "A dense archive of visual fragments and fast references.",
  },
  {
    label: "Blog",
    title: "Design Scenes",
    copy: "Longer writing, release notes, and side observations about making things.",
  },
  {
    label: "About",
    title: "Why do this",
    copy: "A quick note on collecting small design jokes before they disappear.",
  },
];

const moreLinks = [
  { label: "Newsletter", copy: "Weekly dispatches, no spam." },
  { label: "RSS", copy: "Subscribe in your reader." },
  { label: "Search", copy: "Browse by tag, source, or phrase." },
];

function LogoFrame() {
  return (
    <svg
      className="pointer-events-none absolute -left-[6px] -top-[6px] opacity-0 transition-all duration-300 group-hover:opacity-100"
      width="250"
      height="38"
      viewBox="0 0 250 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        className="origin-center scale-90 transition-transform duration-300 group-hover:scale-100"
        x="5"
        y="5"
        width="240"
        height="28"
        stroke="var(--page-accent)"
        strokeWidth="2"
      />
      <rect x="1" y="1" width="8" height="8" fill="var(--background)" stroke="var(--page-accent)" strokeWidth="2" />
      <rect x="241" y="1" width="8" height="8" fill="var(--background)" stroke="var(--page-accent)" strokeWidth="2" />
      <rect x="1" y="29" width="8" height="8" fill="var(--background)" stroke="var(--page-accent)" strokeWidth="2" />
      <rect x="241" y="29" width="8" height="8" fill="var(--background)" stroke="var(--page-accent)" strokeWidth="2" />
    </svg>
  );
}

function FragmentCard({ item, index }: { item: Fragment; index: number }) {
  const [copied, setCopied] = useState<"" | "PNG" | "SVG">("");
  const svgUrl = `https://df.fenx.work/llmeme/${item.svg_path}`;
  const pngUrl = `https://df.fenx.work/llmeme/${item.png_path}`;
  const initials = item.name
    .split("-")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const copyAsset = async (kind: "PNG" | "SVG") => {
    const value = kind === "PNG" ? pngUrl : svgUrl;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(""), 1400);
    } catch {
      setCopied("");
    }
  };

  return (
    <article
      className={[
        "group relative aspect-square overflow-visible bg-transparent",
        "border-b border-[var(--page-line)] md:border-b",
        "lg:border-dashed lg:border-[var(--page-line)]",
        (index + 1) % 3 !== 0 ? "lg:border-r" : "",
      ].join(" ")}
    >
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_top,rgba(9,53,229,0.06),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.7),rgba(255,255,255,0.22))] dark:bg-[radial-gradient(circle_at_top,rgba(118,154,255,0.12),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))]">
          <div className="pointer-events-none absolute inset-x-6 bottom-6 top-6 rounded-[18px] border border-[var(--page-line)]/70" />
          <span className="pointer-events-none absolute left-5 top-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--page-text-caption)]">
            {item.name.replaceAll("-", " ")}
          </span>
          <span className="pointer-events-none absolute right-5 top-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--page-text-caption)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="pointer-events-none absolute inset-x-0 bottom-9 text-center font-heading text-[4.2rem] leading-none text-[var(--page-text-caption)] opacity-15">
            {initials}
          </span>
          <img
            src={svgUrl}
            alt={item.name}
            className="relative z-10 max-h-[78%] max-w-[78%] object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.1)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-[4deg] group-hover:drop-shadow-[0_28px_18px_rgba(0,0,0,0.24)]"
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-3 py-2 text-sm text-[var(--page-text-caption)] opacity-100 transition-opacity md:opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
        <div className="group/info relative inline-flex items-center">
          <button
            type="button"
            aria-label={`Info about ${item.name}`}
            className="inline-flex cursor-default items-center text-[var(--page-text-caption)]"
          >
            <Info className="h-4 w-4" strokeWidth={1.6} />
          </button>
          <div className="pointer-events-none absolute left-0 top-full z-30 mt-2 hidden w-max max-w-[22rem] rounded-xl border border-[var(--page-line)] bg-white p-3 text-sm leading-[1.45] text-[var(--page-text-body)] shadow-[var(--page-shadow)] group-hover/info:block dark:bg-[#1f1f1f]">
            <p>{item.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => copyAsset("PNG")}
            className="inline-flex items-center gap-1 uppercase transition-colors hover:text-[var(--page-text-body)]"
          >
            <Copy className="h-4 w-4" strokeWidth={1.6} />
            {copied === "PNG" ? "Copied" : "PNG"}
          </button>
          <button
            type="button"
            onClick={() => copyAsset("SVG")}
            className="inline-flex items-center gap-1 uppercase transition-colors hover:text-[var(--page-text-body)]"
          >
            <Copy className="h-4 w-4" strokeWidth={1.6} />
            {copied === "SVG" ? "Copied" : "SVG"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const orderedFragments = useMemo(
    () => [...fragments].sort((a, b) => a.order - b.order),
    []
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center bg-background/95 backdrop-blur-sm">
        <nav className="flex w-full max-w-[864px] items-center justify-between px-6 py-3 md:px-6 lg:px-0 lg:py-6">
          <a href="#" className="group relative inline-flex items-center">
            <span className="font-heading text-[1.55rem] tracking-[-0.04em] text-[var(--page-text-title)]">
              Design Fragments
            </span>
            <LogoFrame />
          </a>

          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-[var(--page-text-title)] hover:bg-[var(--page-overlay)] md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>

          <div className="hidden items-center gap-4 md:flex lg:gap-8">
            <div className="group relative">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="rounded-lg p-2 text-[var(--page-text-title)] hover:bg-[var(--page-overlay)]"
                aria-label="Search"
              >
                <Search className="h-6 w-6" strokeWidth={1.5} />
              </button>
              <div className="pointer-events-none absolute left-0 top-full mt-2 w-[200px] rounded-xl border border-[var(--page-line)] bg-white p-3 opacity-0 shadow-[var(--page-shadow)] transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100 dark:bg-[#1f1f1f]">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-[var(--page-text-secondary)]">
                    Use <span className="font-mono">/</span> or <span className="font-mono">S</span>
                  </p>
                  <div className="flex gap-2">
                    <span className="rounded-md border border-[var(--page-line)] px-2 py-1 font-mono text-xs">/</span>
                    <span className="rounded-md border border-[var(--page-line)] px-2 py-1 font-mono text-xs">S</span>
                  </div>
                </div>
              </div>
            </div>

            {navPopovers.map((item) => (
              <div key={item.label} className="group relative">
                <a
                  href="#"
                  className="rounded-lg px-3 py-3 text-[var(--page-text-title)] transition-colors hover:bg-[var(--page-overlay)]"
                >
                  {item.label}
                </a>
                <div className="pointer-events-none absolute left-0 top-full mt-3 w-[304px] rounded-xl border border-[var(--page-line)] bg-white p-2 opacity-0 shadow-[var(--page-shadow)] transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 dark:bg-[#1f1f1f]">
                  <div className="h-[152px] rounded-lg bg-[linear-gradient(135deg,rgba(9,53,229,0.18),rgba(9,53,229,0.03)),radial-gradient(circle_at_top_right,rgba(0,0,0,0.15),transparent_40%)]" />
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-medium text-[var(--page-text-body)]">{item.title}</div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--page-text-secondary)]">
                        {item.copy}
                      </p>
                    </div>
                    <span className="text-xs text-[var(--page-text-secondary)]">Visit</span>
                  </div>
                </div>
              </div>
            ))}

            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((open) => !open)}
                className="inline-flex rounded-lg p-2 text-[var(--page-text-title)] hover:bg-[var(--page-overlay)]"
                aria-label="More"
              >
                <ChevronDown className="h-6 w-6" strokeWidth={1.5} />
              </button>
              <div
                className={[
                  "absolute right-0 top-full mt-2 w-[272px] rounded-xl border border-[var(--page-line)] bg-white p-2 shadow-[var(--page-shadow)] transition-all duration-200 dark:bg-[#1f1f1f]",
                  moreOpen
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "invisible -translate-y-1 scale-95 opacity-0",
                ].join(" ")}
              >
                {moreLinks.map((item) => (
                  <a
                    href="#"
                    key={item.label}
                    className="flex items-center justify-between rounded-lg px-4 py-3 hover:bg-[var(--page-overlay)]"
                  >
                    <div>
                      <div className="text-sm font-medium text-[var(--page-text-body)]">{item.label}</div>
                      <div className="text-xs text-[var(--page-text-secondary)]">{item.copy}</div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[var(--page-text-caption)]" strokeWidth={1.5} />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
                  className="mt-1 flex w-full items-center justify-between rounded-lg px-4 py-3 text-left hover:bg-[var(--page-overlay)]"
                >
                  <div>
                    <div className="text-sm font-medium text-[var(--page-text-body)]">Theme</div>
                    <div className="text-xs text-[var(--page-text-secondary)]">
                      {theme === "light" ? "Light mode" : "Dark mode"}
                    </div>
                  </div>
                  {theme === "light" ? (
                    <Moon className="h-4 w-4 text-[var(--page-text-caption)]" strokeWidth={1.5} />
                  ) : (
                    <Sun className="h-4 w-4 text-[var(--page-text-caption)]" strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>

        <div
          className={[
            "absolute left-0 right-0 top-full overflow-hidden bg-background shadow-lg transition-all duration-300 md:hidden",
            mobileMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <div className="mx-auto flex max-w-[864px] flex-col gap-2 px-6 py-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-3 rounded-lg bg-[var(--page-overlay)] px-4 py-3 text-left text-[var(--page-text-secondary)]"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
              Search titles, links, tags, or issues
            </button>
            {[...navPopovers.map((item) => item.label), ...moreLinks.map((item) => item.label)].map((label) => (
              <a
                key={label}
                href="#"
                className="rounded-lg px-4 py-3 text-[var(--page-text-title)] hover:bg-[var(--page-overlay)]"
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
              className="flex items-center justify-between rounded-lg px-4 py-3 text-[var(--page-text-title)] hover:bg-[var(--page-overlay)]"
            >
              <span>Theme</span>
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[864px] flex-col gap-12 px-6 pb-8 pt-40 md:px-6 lg:px-0">
        <section className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="font-heading text-[clamp(3rem,9vw,5.2rem)] leading-[0.9] tracking-[-0.08em] text-[var(--page-text-title)]">
              LLM
              <br />
              Things
            </div>
          </div>
          <a
            href="https://github.com/fenxer/llm-things"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex h-12 items-center justify-center rounded-full border border-[var(--page-line)] bg-white px-5 text-sm font-medium text-[var(--page-text-body)] shadow-[var(--page-shadow)] transition-transform duration-300 hover:scale-110 dark:bg-[#1f1f1f]"
          >
            GitHub
          </a>
        </section>

        <section className="flex flex-col gap-2">
          <p className="max-w-[44rem] text-lg leading-relaxed text-[var(--page-text-body)]">
            Though born within user interfaces, we must not forget that the root of design lies in expression.
          </p>
          <p className="max-w-[44rem] text-sm leading-relaxed text-[var(--page-text-secondary)]">
            Font uses{" "}
            <a
              className="underline decoration-[var(--page-text-caption)] underline-offset-4"
              href="https://ateliertriay.github.io/bricolage/"
              target="_blank"
              rel="noreferrer"
            >
              Bricolage Grotesque
            </a>{" "}
            and MiSans VF. Logo copyrights belong to their brands.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-3">
          {orderedFragments.map((item, index) => (
            <FragmentCard key={item.name} item={item} index={index} />
          ))}
        </section>

        <div className="flex justify-center pb-6">
          <p className="text-sm text-[var(--page-text-caption)]">May be updated!</p>
        </div>
      </main>

      <div
        className={[
          "fixed inset-0 z-[60] flex items-start justify-center bg-black/25 px-4 pt-24 backdrop-blur-sm transition-all",
          searchOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        onClick={() => setSearchOpen(false)}
      >
        <div
          className={[
            "w-full max-w-[640px] rounded-[24px] border border-[var(--page-line)] bg-[#f7f7f7] p-6 shadow-[var(--page-shadow)] transition-all dark:bg-[#171717]",
            searchOpen ? "scale-100" : "scale-95",
          ].join(" ")}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="font-heading text-2xl tracking-[-0.06em] text-[var(--page-text-title)]">
                Search fragments
              </div>
              <p className="mt-1 text-sm text-[var(--page-text-secondary)]">
                Browse by keyword, tag, site, or issue.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="rounded-lg p-2 text-[var(--page-text-secondary)] hover:bg-[var(--page-overlay)]"
              aria-label="Close search"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative mt-6">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--page-text-caption)]" />
            <input
              autoFocus
              type="text"
              placeholder="Search keywords, tags, links, or issue numbers..."
              className="w-full rounded-2xl border border-transparent bg-white px-14 py-5 text-[var(--page-text-body)] shadow-[var(--page-shadow)] outline-none ring-0 placeholder:text-[var(--page-text-caption)] focus:border-[var(--page-accent)] dark:bg-[#232323]"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {["claude", "deepseek", "tailwind", "agents", "closeai"].map((tag) => (
              <button
                type="button"
                key={tag}
                className="rounded-full border border-[var(--page-line)] px-3 py-1.5 text-sm text-[var(--page-text-secondary)] hover:bg-[var(--page-overlay)]"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
