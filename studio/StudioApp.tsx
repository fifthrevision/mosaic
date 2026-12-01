import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { Palette, X } from "lucide-react";
import { Button } from "@fifthrevision/mosaic/button";
import { cn } from "@fifthrevision/mosaic/cn";
import { ConfirmProvider } from "@fifthrevision/mosaic/confirm-dialog";
import { IconButton } from "@fifthrevision/mosaic/icon-button";
import { NavItem } from "@fifthrevision/mosaic/nav-item";
import { SectionHeader } from "@fifthrevision/mosaic/section-header";
import {
  SegmentedControl,
  type SegmentedOption,
} from "@fifthrevision/mosaic/segmented-control";
import { TooltipProvider } from "@fifthrevision/mosaic/tooltip";
import generatedColorsCss from "../src/colors.generated.css?raw";
import { Portfolio } from "./Portfolio";

const designModules = import.meta.glob<Record<string, unknown>>(
  "../src/**/*.design.tsx",
  { eager: false },
);

const metaModules = import.meta.glob<{
  title?: string;
  group?: string;
  order?: number;
}>("../src/**/*.design.tsx", {
  eager: true,
  query: "?meta",
  import: "default",
});

const FOUNDATIONS_GROUP = "Foundations";
const UNGROUPED = "Other";

type DesignEntry = {
  name: string;
  group: string;
  order: number;
  path: string;
  load: () => Promise<Record<string, unknown>>;
};

function parseEntries(): DesignEntry[] {
  return Object.entries(designModules).map(([filePath, load]) => {
    const match = filePath.match(/\/([^/]+)\.design\.tsx$/);
    const fileName = match?.[1] ?? filePath;
    const meta = metaModules[filePath];
    const fallback = fileName.charAt(0).toUpperCase() + fileName.slice(1);
    const name = meta?.title ?? fallback;
    const urlPath = encodeURIComponent(fileName);
    return {
      name,
      group: meta?.group ?? UNGROUPED,
      order: meta?.order ?? Infinity,
      path: urlPath,
      load: load as () => Promise<Record<string, unknown>>,
    };
  });
}

function byOrderThenName(a: DesignEntry, b: DesignEntry) {
  return a.order - b.order || a.name.localeCompare(b.name);
}

function foundationEntries(entries: DesignEntry[]): DesignEntry[] {
  return entries
    .filter((entry) => entry.group === FOUNDATIONS_GROUP)
    .sort(byOrderThenName);
}

function componentGroups(entries: DesignEntry[]): [string, DesignEntry[]][] {
  const groups = new Map<string, DesignEntry[]>();
  for (const entry of entries) {
    if (entry.group === FOUNDATIONS_GROUP) continue;
    const members = groups.get(entry.group) ?? [];
    members.push(entry);
    groups.set(entry.group, members);
  }
  for (const members of groups.values()) {
    members.sort(byOrderThenName);
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
}

const COLORS_PATH = "colors";

function getPath() {
  return window.location.hash.replace(/^#\/?/, "");
}

function usePath() {
  return useSyncExternalStore((cb) => {
    window.addEventListener("hashchange", cb);
    return () => window.removeEventListener("hashchange", cb);
  }, getPath);
}

const DEFAULT_THEME = "light";

// The default mode is `:root` in the generated CSS, so only the other modes
// are discoverable: they're the classes in unindented rules made of `:root`
// and classes. A mode with no values of its own shares `:root`'s rule.
const MODE_CLASSES = [
  ...new Set(
    [
      ...generatedColorsCss.matchAll(
        /^((?::root|\.[\w-]+)(?:,\s*(?::root|\.[\w-]+))*)\s*\{/gm,
      ),
    ]
      .flatMap((match) => match[1].split(","))
      .map((selector) => selector.trim())
      .filter((selector) => selector.startsWith("."))
      .map((selector) => selector.slice(1)),
  ),
];

const THEME_OPTIONS: readonly SegmentedOption<string>[] = [
  DEFAULT_THEME,
  ...MODE_CLASSES,
].map((mode) => ({
  value: mode,
  label: mode[0].toUpperCase() + mode.slice(1),
}));

function currentTheme(): string {
  const classes = document.documentElement.classList;
  return (
    MODE_CLASSES.findLast((mode) => classes.contains(mode)) ?? DEFAULT_THEME
  );
}

function applyTheme(theme: string) {
  const classes = document.documentElement.classList;
  classes.remove(...MODE_CLASSES);
  if (theme !== DEFAULT_THEME) classes.add(theme);
  localStorage.setItem("studio-theme", theme);
}

const DEFAULT_THEME_COLOR = "blue";

const THEME_COLOR_SWATCHES = [
  { color: "mandarin", swatchClass: "bg-mandarin-500" },
  { color: "yellow", swatchClass: "bg-yellow-500" },
  { color: "lime", swatchClass: "bg-lime-500" },
  { color: "emerald", swatchClass: "bg-emerald-500" },
  { color: "blue", swatchClass: "bg-blue-500" },
  { color: "teal", swatchClass: "bg-teal-500" },
  { color: "indigo", swatchClass: "bg-indigo-500" },
  { color: "purple", swatchClass: "bg-purple-500" },
  { color: "magenta", swatchClass: "bg-magenta-500" },
] as const;

function currentThemeColor(): string {
  const classes = document.documentElement.classList;
  return (
    THEME_COLOR_SWATCHES.find(({ color }) => classes.contains(`theme-${color}`))
      ?.color ?? DEFAULT_THEME_COLOR
  );
}

function applyThemeColor(themeColor: string) {
  const classes = document.documentElement.classList;
  classes.remove(...THEME_COLOR_SWATCHES.map(({ color }) => `theme-${color}`));
  if (themeColor !== DEFAULT_THEME_COLOR) classes.add(`theme-${themeColor}`);
  localStorage.setItem("studio-theme-color", themeColor);
}

function Sidebar({
  entries,
  activePath,
}: {
  entries: DesignEntry[];
  activePath: string;
}) {
  const [theme, setTheme] = useState(currentTheme);
  const [themeColor, setThemeColor] = useState(currentThemeColor);

  return (
    <aside className="fixed top-0 left-0 flex h-full w-56 flex-col gap-4 border-r border-separator-primary bg-surface-shell px-6 pt-5.5 pb-4">
      {/* 22px above a 32px row puts the title level with the dtg editor's, in the frame beside it. */}
      <h1 className="flex h-8 shrink-0 items-center text-title text-label">
        Mosaic Studio
      </h1>
      <nav className="-mx-6 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6">
        <section className="flex flex-col gap-0.5">
          <SectionHeader title="Foundations" />
          {import.meta.env.VITE_DTG_URL && (
            <NavItem
              variant="tinted"
              active={activePath === COLORS_PATH}
              href={`#/${COLORS_PATH}`}
            >
              Colors
            </NavItem>
          )}
          {foundationEntries(entries).map((e) => (
            <NavItem
              key={e.path}
              variant="tinted"
              active={activePath === e.path}
              href={`#/${e.path}`}
            >
              {e.name}
            </NavItem>
          ))}
        </section>
        <hr className="shrink-0 border-separator-primary" />
        {componentGroups(entries).map(([group, members]) => (
          <section key={group} className="flex flex-col gap-0.5">
            <SectionHeader title={group} />
            {members.map((e) => (
              <NavItem
                key={e.path}
                variant="tinted"
                active={activePath === e.path}
                href={`#/${e.path}`}
              >
                {e.name}
              </NavItem>
            ))}
          </section>
        ))}
      </nav>
      <div
        role="radiogroup"
        aria-label="Theme color"
        className="flex justify-between"
      >
        {THEME_COLOR_SWATCHES.map(({ color, swatchClass }) => (
          <button
            key={color}
            type="button"
            role="radio"
            aria-checked={themeColor === color}
            aria-label={color}
            title={color}
            onClick={() => {
              applyThemeColor(color);
              setThemeColor(color);
            }}
            className={cn(
              "h-4 w-4 rounded-full outline-offset-2 outline-shape-primary",
              swatchClass,
              themeColor === color && "outline-2",
            )}
          />
        ))}
      </div>
      <SegmentedControl
        className="-mx-2"
        aria-label="Theme"
        options={THEME_OPTIONS}
        value={theme}
        onChange={(option) => {
          applyTheme(option);
          setTheme(option);
        }}
      />
    </aside>
  );
}

function DesignPage({ entry }: { entry: DesignEntry }) {
  const [mod, setMod] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    setMod(null);
    entry.load().then(setMod);
  }, [entry]);

  if (!mod) return <div className="p-8 text-label-secondary">Loading…</div>;
  return <Portfolio module={mod} name={entry.name} />;
}

type FramePlacement = "page" | "panel" | "hidden";

const FRAME_PLACEMENT_CLASS: Record<FramePlacement, string> = {
  page: "fixed inset-y-0 right-0 left-56",
  panel: "fixed inset-y-0 right-0 w-120 border-l border-separator-primary",
  hidden: "hidden",
};

// One frame for the whole session, only ever restyled: moving an iframe to
// another place in the document reloads it, and the editor keeps its
// visitors' edits in the page.
function DtgFrame({
  placement,
  frameRef,
}: {
  placement: FramePlacement;
  frameRef: RefObject<HTMLIFrameElement | null>;
}) {
  return (
    <div className={FRAME_PLACEMENT_CLASS[placement]}>
      <iframe
        ref={frameRef}
        title="Colors"
        src={import.meta.env.VITE_DTG_URL}
        className="block h-full w-full border-0"
      />
    </div>
  );
}

// The dtg editor posts the CSS for whatever it shows, edits being tried
// included; laid over the built colors, it re-skins every component live.
// The page's canvas color and selected tint go back to the editor whenever
// they change, from an edit or a theme switch, so the docked panel is drawn
// on the same background as the page beside it and selects with its tint.
function useLiveColors(frameRef: RefObject<HTMLIFrameElement | null>) {
  useEffect(() => {
    const style = document.head.appendChild(document.createElement("style"));
    style.id = "dtg-live";
    const postAppearance = () => {
      const styles = getComputedStyle(document.body);
      const editor = frameRef.current?.contentWindow;
      editor?.postMessage(
        {
          type: "dtg:background",
          color: styles.getPropertyValue("--surface-canvas").trim(),
        },
        "*",
      );
      editor?.postMessage(
        {
          type: "dtg:tint",
          color: styles.getPropertyValue("--state-selected-tint").trim(),
        },
        "*",
      );
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frameRef.current?.contentWindow) return;
      const data = event.data as { type?: unknown; css?: unknown } | null;
      if (data?.type === "dtg:css" && typeof data.css === "string") {
        style.textContent = data.css;
        postAppearance();
      }
    };
    const themeObserver = new MutationObserver(postAppearance);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    addEventListener("message", onMessage);
    frameRef.current?.contentWindow?.postMessage({ type: "dtg:css?" }, "*");
    return () => {
      themeObserver.disconnect();
      removeEventListener("message", onMessage);
      style.remove();
    };
  }, [frameRef]);
}

export function StudioApp() {
  const entries = parseEntries();
  const firstEntryPath = foundationEntries(entries)[0]?.path ?? "";
  const landingPath = import.meta.env.VITE_DTG_URL
    ? COLORS_PATH
    : firstEntryPath;
  const path = usePath() || landingPath;
  const entry = path ? entries.find((e) => e.path === path) : null;
  const frameRef = useRef<HTMLIFrameElement>(null);
  useLiveColors(frameRef);
  const [docked, setDocked] = useState(false);
  const placement: FramePlacement =
    path === COLORS_PATH ? "page" : docked ? "panel" : "hidden";

  return (
    <TooltipProvider>
      <ConfirmProvider>
        <div className="flex min-h-screen">
          <Sidebar entries={entries} activePath={path} />
          <main
            className={cn("ml-56 flex-1", placement === "panel" && "mr-120")}
          >
            {path && path !== COLORS_PATH && !entry && (
              <div className="p-8 text-label-secondary">Not found.</div>
            )}
            {entry && <DesignPage entry={entry} />}
          </main>
          {import.meta.env.VITE_DTG_URL && (
            <DtgFrame placement={placement} frameRef={frameRef} />
          )}
          {placement === "hidden" && import.meta.env.VITE_DTG_URL && (
            <div className="fixed right-4 bottom-4">
              <Button icon={Palette} onClick={() => setDocked(true)}>
                Edit colors
              </Button>
            </div>
          )}
          {placement === "panel" && (
            <div className="fixed top-4 right-4">
              <IconButton
                icon={X}
                aria-label="Close colors"
                title="Close colors"
                onClick={() => setDocked(false)}
              />
            </div>
          )}
        </div>
      </ConfirmProvider>
    </TooltipProvider>
  );
}

if (import.meta.hot) {
  import.meta.hot.accept();
}
