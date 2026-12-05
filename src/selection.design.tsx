import {
  ChevronDown,
  ChevronRight,
  File,
  Folder,
  FolderOpen,
} from "lucide-react";
import { useState } from "react";
import { cn } from "./cn";

export const meta = {
  title: "Selection",
  group: "Experiments",
  description:
    "Sketches of how selection looks on a table and a file tree, which Mosaic has no components for yet. Use them as the reference until those components exist.",
};

const TABLE_ROWS = [
  { key: "briefing", name: "CFO briefing", owner: "Dana", updated: "2h ago" },
  { key: "triage", name: "Inbox triage", owner: "Sam", updated: "Yesterday" },
  { key: "digest", name: "Weekly digest", owner: "Dana", updated: "Nov 28" },
  { key: "intake", name: "Vendor intake", owner: "Priya", updated: "Nov 21" },
  { key: "renewals", name: "Renewals", owner: "Sam", updated: "Nov 3" },
];

// The selected row draws its border over the lines the table already has
// (the row separators and the container's edge), so the two never sit side by
// side.
const TABLE_ROW_SELECTED =
  "bg-state-selected after:pointer-events-none after:absolute after:-inset-x-px after:-inset-y-px after:border after:border-separator-selected last:after:rounded-b-md";

const TABLE_COLUMNS =
  "grid grid-cols-[1fr_5rem_5.5rem] items-center gap-3 px-3";

function SelectionTable() {
  const [selected, setSelected] = useState(["triage", "digest", "renewals"]);
  return (
    <div className="w-88 rounded-md border border-separator-secondary bg-surface-card card-shadow">
      <div
        className={cn(
          TABLE_COLUMNS,
          "h-8 border-b border-separator-primary text-body-sm font-medium text-label-secondary",
        )}
      >
        <span>Agent</span>
        <span>Owner</span>
        <span>Updated</span>
      </div>
      {TABLE_ROWS.map((row) => {
        const isSelected = selected.includes(row.key);
        return (
          <button
            key={row.key}
            type="button"
            aria-pressed={isSelected}
            onClick={() =>
              setSelected(
                isSelected
                  ? selected.filter((key) => key !== row.key)
                  : [...selected, row.key],
              )
            }
            className={cn(
              TABLE_COLUMNS,
              "relative h-9 w-full border-b border-separator-secondary text-left text-body-md last:rounded-b-[7px] last:border-b-0 focus-visible:control-focus-ring",
              isSelected ? TABLE_ROW_SELECTED : "hover:bg-state-hover",
            )}
          >
            <span className="truncate font-medium text-label">{row.name}</span>
            <span className="text-label-secondary">{row.owner}</span>
            <span className="text-label-secondary">{row.updated}</span>
          </button>
        );
      })}
    </div>
  );
}

export const Table = () => <SelectionTable />;

type TreeRow = {
  depth: number;
  name: string;
  added?: number;
  removed?: number;
} & ({ kind: "file" } | { kind: "folder"; open: boolean });

const TREE: TreeRow[] = [
  { kind: "folder", depth: 0, name: "skills", open: true },
  { kind: "folder", depth: 1, name: "mosaic", open: true },
  { kind: "file", depth: 2, name: "components.md", added: 7, removed: 5 },
  { kind: "file", depth: 2, name: "SKILL.md", added: 5 },
  { kind: "file", depth: 2, name: "tokens.md", added: 16, removed: 4 },
  { kind: "folder", depth: 0, name: "src", open: true },
  { kind: "file", depth: 1, name: "base.css", added: 2, removed: 2 },
  { kind: "file", depth: 1, name: "colors.dtg.yaml", added: 13, removed: 13 },
  {
    kind: "file",
    depth: 1,
    name: "nav-item.design.tsx",
    added: 189,
    removed: 28,
  },
  { kind: "file", depth: 1, name: "nav-item.tsx", added: 19, removed: 8 },
  { kind: "file", depth: 1, name: "theme.css", added: 22, removed: 4 },
  {
    kind: "folder",
    depth: 0,
    name: "studio",
    open: false,
    added: 4,
    removed: 4,
  },
];

const TREE_ROW_SELECTED =
  "bg-state-selected shadow-[inset_0_0_0_1px_var(--color-separator-selected),0px_1px_6px_-1px_var(--color-shadow-1)]";

function SelectionFileTree() {
  const [current, setCurrent] = useState("tokens.md");
  return (
    <div className="flex w-72 flex-col rounded-md bg-surface-shell p-2">
      {TREE.map((row) => {
        const isFolder = row.kind === "folder";
        const Chevron = isFolder && row.open ? ChevronDown : ChevronRight;
        const Icon = isFolder ? (row.open ? FolderOpen : Folder) : File;
        const isSelected = !isFolder && current === row.name;
        return (
          <button
            key={row.name}
            type="button"
            aria-pressed={isFolder ? undefined : isSelected}
            onClick={isFolder ? undefined : () => setCurrent(row.name)}
            style={{ paddingLeft: 6 + row.depth * 14 }}
            className={cn(
              "flex h-6 w-full shrink-0 items-center gap-1.5 rounded-h6 pr-2 text-left text-body-sm text-label focus-visible:control-focus-ring",
              isSelected ? TREE_ROW_SELECTED : "hover:bg-state-hover",
            )}
          >
            <Chevron
              size={12}
              className={cn(
                "shrink-0 text-shape-tertiary",
                !isFolder && "invisible",
              )}
            />
            <Icon size={14} className="shrink-0 text-shape-secondary" />
            <span className="min-w-0 flex-1 truncate">{row.name}</span>
            {row.added !== undefined && (
              <span className="text-body-xs text-shape-constructive">
                +{row.added}
              </span>
            )}
            {row.removed !== undefined && (
              <span className="text-body-xs text-shape-destructive">
                −{row.removed}
              </span>
            )}
            {row.added !== undefined && (
              <span className="size-1.5 shrink-0 rounded-full bg-shape-warning" />
            )}
          </button>
        );
      })}
    </div>
  );
}

export const FileTree = () => <SelectionFileTree />;
