import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { Menu, Palette, Search } from "lucide-react";
import { cn } from "@fifthrevision/mosaic/cn";
import { ConfirmProvider } from "@fifthrevision/mosaic/confirm-dialog";
import { FadingScrollArea } from "@fifthrevision/mosaic/fading-scroll-area";
import { IconButton } from "@fifthrevision/mosaic/icon-button";
import { IconToggle } from "@fifthrevision/mosaic/icon-toggle";
import { Input } from "@fifthrevision/mosaic/input";
import { NavItem } from "@fifthrevision/mosaic/nav-item";
import { NavGroupLabel } from "@fifthrevision/mosaic/nav-group-label";
import { Select } from "@fifthrevision/mosaic/select";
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
function modeClassesIn(css: string): string[] {
  return [
    ...new Set(
      [
        ...css.matchAll(
          /^((?::root|\.[\w-]+)(?:,\s*(?::root|\.[\w-]+))*)\s*\{/gm,
        ),
      ]
        .flatMap((match) => match[1].split(","))
        .map((selector) => selector.trim())
        .filter((selector) => selector.startsWith("."))
        .map((selector) => selector.slice(1)),
    ),
  ];
}

function currentTheme(modeClasses: string[]): string {
  const classes = document.documentElement.classList;
  return (
    modeClasses.findLast((mode) => classes.contains(mode)) ?? DEFAULT_THEME
  );
}

function applyTheme(theme: string, modeClasses: string[]) {
  const classes = document.documentElement.classList;
  classes.remove(...modeClasses);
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
  modeClasses,
  drawerOpen,
  onNavigate,
}: {
  entries: DesignEntry[];
  activePath: string;
  modeClasses: string[];
  /** Below md the sidebar is a drawer; from md up it is always shown. */
  drawerOpen: boolean;
  onNavigate: () => void;
}) {
  const [theme, setTheme] = useState(() => currentTheme(modeClasses));
  const [themeColor, setThemeColor] = useState(currentThemeColor);
  const [filter, setFilter] = useState("");
  const query = filter.trim().toLowerCase();
  const matchingEntries = entries.filter((entry) =>
    entry.name.toLowerCase().includes(query),
  );
  const showColors =
    Boolean(import.meta.env.VITE_DTG_URL) && "colors".includes(query);
  const foundations = foundationEntries(matchingEntries);
  const groups = componentGroups(matchingEntries);
  const hasFoundations = showColors || foundations.length > 0;

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-40 flex h-full w-56 flex-col gap-4 border-r border-separator-primary bg-surface-shell px-4 pt-5.5 pb-4 max-md:transition-transform",
        drawerOpen ? "max-md:dialog-shadow" : "max-md:-translate-x-full",
      )}
    >
      {/* 22px above a 32px row puts the title level with the dtg editor's, in the frame beside it. */}
      <h1 className="flex h-8 shrink-0 items-center text-heading-md text-label">
        Mosaic Studio
      </h1>
      <div className="-mx-2">
        <Input
          type="search"
          icon={Search}
          placeholder="Filter"
          aria-label="Filter components"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
      </div>
      <FadingScrollArea
        className="-mx-4 min-h-0 flex-1"
        fadeClassName="bg-surface-shell"
      >
        <nav className="flex flex-col gap-4 px-4" onClick={onNavigate}>
          {hasFoundations && (
            <section className="flex flex-col gap-0.5">
              <NavGroupLabel title="Foundations" />
              {showColors && (
                <NavItem
                  variant="selection"
                  active={activePath === COLORS_PATH}
                  href={`#/${COLORS_PATH}`}
                >
                  Colors
                </NavItem>
              )}
              {foundations.map((e) => (
                <NavItem
                  key={e.path}
                  variant="selection"
                  active={activePath === e.path}
                  href={`#/${e.path}`}
                >
                  {e.name}
                </NavItem>
              ))}
            </section>
          )}
          {hasFoundations && groups.length > 0 && (
            <hr className="shrink-0 border-separator-primary" />
          )}
          {!hasFoundations && groups.length === 0 && (
            <p className="text-body-md text-label-tertiary">No matches.</p>
          )}
          {groups.map(([group, members]) => (
            <section key={group} className="flex flex-col gap-0.5">
              <NavGroupLabel title={group} />
              {members.map((e) => (
                <NavItem
                  key={e.path}
                  variant="selection"
                  active={activePath === e.path}
                  href={`#/${e.path}`}
                >
                  {e.name}
                </NavItem>
              ))}
            </section>
          ))}
        </nav>
      </FadingScrollArea>
      <div className="-mx-2">
        <Select
          aria-label="Mode"
          value={theme}
          onChange={(event) => {
            applyTheme(event.target.value, modeClasses);
            setTheme(event.target.value);
          }}
        >
          {[DEFAULT_THEME, ...modeClasses].map((mode) => (
            <option key={mode} value={mode}>
              {mode[0].toUpperCase() + mode.slice(1)}
            </option>
          ))}
        </Select>
      </div>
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
  page: "fixed top-12 right-0 bottom-0 left-0 md:top-0 md:left-56",
  panel:
    "fixed top-12 right-0 bottom-0 w-full border-separator-primary md:top-0 md:w-120 md:border-l",
  hidden: "hidden",
};

// In dev the editor's URL is written as localhost, which on another machine
// is that machine; the editor runs on whichever host served this page.
function dtgFrameUrl() {
  const url = new URL(import.meta.env.VITE_DTG_URL, window.location.href);
  url.hostname = window.location.hostname;
  return url.href;
}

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
        src={dtgFrameUrl()}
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
function useLiveColors(
  frameRef: RefObject<HTMLIFrameElement | null>,
): string[] {
  const [modeClasses, setModeClasses] = useState(() =>
    modeClassesIn(generatedColorsCss),
  );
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
          color: styles.getPropertyValue("--state-selected").trim(),
        },
        "*",
      );
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frameRef.current?.contentWindow) return;
      const data = event.data as { type?: unknown; css?: unknown } | null;
      if (data?.type === "dtg:css" && typeof data.css === "string") {
        style.textContent = data.css;
        const liveModeClasses = modeClassesIn(data.css);
        setModeClasses((previous) =>
          previous.join() === liveModeClasses.join()
            ? previous
            : liveModeClasses,
        );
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
  return modeClasses;
}

const DOCKED_STORAGE_KEY = "studio-colors-docked";

export function StudioApp() {
  const entries = parseEntries();
  const firstEntryPath = foundationEntries(entries)[0]?.path ?? "";
  const landingPath = import.meta.env.VITE_DTG_URL
    ? COLORS_PATH
    : firstEntryPath;
  const path = usePath() || landingPath;
  const entry = path ? entries.find((e) => e.path === path) : null;
  const frameRef = useRef<HTMLIFrameElement>(null);
  const modeClasses = useLiveColors(frameRef);
  const [docked, setDocked] = useState(
    () => localStorage.getItem(DOCKED_STORAGE_KEY) === "true",
  );
  const dock = (next: boolean) => {
    setDocked(next);
    localStorage.setItem(DOCKED_STORAGE_KEY, String(next));
  };
  const placement: FramePlacement =
    path === COLORS_PATH ? "page" : docked ? "panel" : "hidden";
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <TooltipProvider>
      <ConfirmProvider>
        <div className="flex min-h-dvh">
          <header className="fixed inset-x-0 top-0 z-20 flex h-12 items-center gap-1 border-b border-separator-primary bg-surface-shell px-2 md:hidden">
            <IconButton
              icon={Menu}
              variant="subtle"
              aria-label="Open navigation"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            />
            <span className="text-heading-md text-label">
              {entry?.name ?? "Mosaic Studio"}
            </span>
          </header>
          {drawerOpen && (
            <div
              className="fixed inset-0 z-30 bg-surface-scrim md:hidden"
              onClick={() => setDrawerOpen(false)}
            />
          )}
          <Sidebar
            entries={entries}
            activePath={path}
            modeClasses={modeClasses}
            drawerOpen={drawerOpen}
            onNavigate={() => setDrawerOpen(false)}
          />
          <main
            className={cn(
              "min-w-0 flex-1 max-md:pt-12 md:ml-56",
              placement === "panel" && "md:mr-120",
            )}
          >
            {path && path !== COLORS_PATH && !entry && (
              <div className="p-8 text-label-secondary">Not found.</div>
            )}
            {entry && <DesignPage entry={entry} />}
          </main>
          {import.meta.env.VITE_DTG_URL && (
            <DtgFrame placement={placement} frameRef={frameRef} />
          )}
          {placement !== "page" && import.meta.env.VITE_DTG_URL && (
            <div
              className={cn(
                "fixed top-2 right-4 z-20 md:top-5.5",
                placement === "panel" && "md:right-124",
              )}
            >
              <IconToggle
                icon={Palette}
                title="Edit colors"
                aria-label="Edit colors"
                pressed={placement === "panel"}
                onPressedChange={dock}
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
