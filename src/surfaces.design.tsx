import { Blocks, FlaskConical, Rocket } from "lucide-react";
import { ColumnLabel, Rule } from "../studio/DesignHelpers";
import { cn } from "./cn";

export const meta = {
  title: "Surfaces",
  group: "Foundations",
  order: 2,
  description:
    "The background layers of the interface and their hover and selected states. Use it to choose a background by the layer something sits on.",
};

export const Layers = () => (
  <div className="flex flex-col gap-6">
    <Rule>
      Surfaces are layers, each sitting on the one before it. Pick by layer: a
      box inside page content is a card or a card region even if shell happens
      to look right.
    </Rule>
    <div className="flex gap-6 rounded-xl bg-surface-shell p-6">
      <div className="w-52 shrink-0">
        <ColumnLabel>surface-shell (app frame)</ColumnLabel>
      </div>
      <div className="flex flex-1 flex-col gap-6">
        <div className="flex flex-col gap-4 rounded-xl bg-surface-canvas p-6">
          <ColumnLabel>surface-canvas (page content)</ColumnLabel>
          <div className="flex flex-col gap-4 rounded-md border border-separator-secondary bg-surface-card p-6 card-shadow">
            <ColumnLabel>surface-card (card on the canvas)</ColumnLabel>
            <div className="rounded-md bg-surface-card-subdued p-4">
              <ColumnLabel>
                surface-card-subdued (region inside a card)
              </ColumnLabel>
            </div>
          </div>
          <div className="rounded-md border border-separator-secondary bg-surface-stage p-6">
            <ColumnLabel>surface-stage</ColumnLabel>
          </div>
        </div>
        <div className="flex flex-col overflow-hidden rounded-xl bg-surface-canvas">
          <div className="flex h-10 shrink-0 items-center px-6">
            <ColumnLabel>surface-canvas (40px bar)</ColumnLabel>
          </div>
          <div className="h-40 bg-surface-stage p-6">
            <ColumnLabel>
              surface-stage (fills the canvas edge to edge)
            </ColumnLabel>
          </div>
        </div>
      </div>
    </div>
    <div className="relative h-56 overflow-hidden rounded-xl bg-surface-canvas p-6">
      <div className="rounded-md border border-separator-secondary bg-surface-card p-6 card-shadow">
        <p className="text-body-md text-label">Page content behind the modal</p>
      </div>
      <div className="absolute inset-0 flex items-center justify-end gap-4 bg-surface-scrim px-6">
        <ColumnLabel>surface-scrim</ColumnLabel>
        <div className="flex w-72 flex-col gap-3 rounded-xl border border-separator-secondary bg-surface-dialog p-4 dialog-shadow">
          <ColumnLabel>surface-dialog</ColumnLabel>
          <div className="rounded-md border border-separator-secondary bg-surface-card p-3">
            <ColumnLabel>surface-card nests inside</ColumnLabel>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const INSET_ICONS = [Blocks, FlaskConical, Rocket];

const LAYERS_BEHIND_INSET = [
  { name: "on surface-shell", className: "bg-surface-shell" },
  { name: "on surface-canvas", className: "bg-surface-canvas" },
  { name: "on surface-card", className: "bg-surface-card" },
  { name: "on a hovered row", className: "bg-state-hover" },
];

export const Inset = () => (
  <div className="flex flex-col gap-6">
    <Rule>
      surface-inset is the resting fill of a small region set into a layer: an
      icon box, inline code, a code block, a keycap. It is translucent, so it
      works on any layer and stays visible on a hovered row.
    </Rule>
    <div className="grid gap-4 md:grid-cols-2">
      {LAYERS_BEHIND_INSET.map(({ name, className }) => (
        <div
          key={name}
          className={cn(
            "flex min-w-0 flex-col gap-4 rounded-md border border-separator-secondary p-6",
            className,
          )}
        >
          <ColumnLabel>{name}</ColumnLabel>
          <div className="flex items-center gap-2">
            {INSET_ICONS.map((Icon, index) => (
              <span
                key={index}
                className="flex size-6 shrink-0 items-center justify-center rounded-sm bg-surface-inset text-label"
              >
                <Icon size={14} />
              </span>
            ))}
            <p className="ml-2 text-body-md text-label">
              Set{" "}
              <code className="rounded-sm bg-surface-inset px-1 py-0.5 font-mono">
                output:
              </code>{" "}
              first
            </p>
          </div>
          <pre className="overflow-x-auto rounded-md bg-surface-inset p-4 font-mono text-body-sm text-label">
            {"output:\n  exporter: otlp\n  write_deadline: 5s"}
          </pre>
        </div>
      ))}
    </div>
  </div>
);

export const States = () => (
  <div className="flex flex-col gap-6">
    <Rule>
      Strips tint: rows, nav items, menu items and subtle buttons. A destination
      (the current tab, segment, or place in the navigation) reads as raised:
      state-destination with control-shadow. A selection (one item picked from a
      collection) reads as tinted and outlined: state-selected with a
      separator-selected border, and selection-shadow on a free-standing row.
      Both take the primary label while their siblings stay secondary.
    </Rule>
    <div className="flex w-96 flex-col gap-1 rounded-xl bg-surface-shell p-3">
      <div className="flex items-center justify-between rounded-md px-3 py-2">
        <span className="text-body-md font-medium text-label-secondary">
          Agents
        </span>
        <ColumnLabel>at rest</ColumnLabel>
      </div>
      <div className="flex items-center justify-between rounded-md bg-state-hover px-3 py-2">
        <span className="text-body-md font-medium text-label-secondary">
          Evaluations
        </span>
        <ColumnLabel>state-hover</ColumnLabel>
      </div>
      <div className="flex items-center justify-between rounded-md bg-state-active px-3 py-2">
        <span className="text-body-md font-medium text-label-secondary">
          Datasets
        </span>
        <ColumnLabel>state-active (pressed or open)</ColumnLabel>
      </div>
      <div className="flex items-center justify-between rounded-md bg-state-destination px-3 py-2 control-shadow">
        <span className="text-body-md font-medium text-label">Settings</span>
        <ColumnLabel>state-destination (where you are)</ColumnLabel>
      </div>
      <div className="flex items-center justify-between rounded-md border border-separator-selected bg-state-selected px-3 py-2 selection-shadow">
        <span className="text-body-md font-medium text-label">Billing</span>
        <ColumnLabel>state-selected (what you picked)</ColumnLabel>
      </div>
    </div>
  </div>
);

export const Diff = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      The line role marks a changed line; the text role marks the changed span
      within it.
    </Rule>
    <div className="overflow-hidden rounded-md border border-separator-secondary font-mono text-body-xs text-label">
      <div className="px-3 py-1">const retries = options.retries;</div>
      <div className="flex justify-between bg-diff-removed-line px-3 py-1">
        <span>
          const delay = <span className="bg-diff-removed-text">1000</span>;
        </span>
        <span className="text-label-secondary">
          diff-removed-line, diff-removed-text
        </span>
      </div>
      <div className="flex justify-between bg-diff-added-line px-3 py-1">
        <span>
          const delay ={" "}
          <span className="bg-diff-added-text">options.delay ?? 1000</span>;
        </span>
        <span className="text-label-secondary">
          diff-added-line, diff-added-text
        </span>
      </div>
      <div className="px-3 py-1">return retry(run, retries, delay);</div>
    </div>
  </div>
);
