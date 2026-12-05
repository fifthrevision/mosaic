import { Annotated, ColumnLabel, Rule } from "../studio/DesignHelpers";
import { Chip } from "./chip";

export const meta = {
  title: "Shadows",
  group: "Foundations",
  order: 4,
  description:
    "Each shadow on the thing it belongs to, from the lowest elevation to the highest. Shadow colors deepen in dark mode, so use these in place of stock shadow-sm and shadow-md.",
};

const RAISED_CONTROL =
  "flex h-8 items-center rounded-md border border-separator-secondary bg-surface-button px-3 text-body-md font-medium text-label";

export const Controls = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      Controls are raised, input wells are sunken, and markers that aren't
      controls are barely raised.
    </Rule>
    <div className="divide-y divide-separator-secondary">
      <Annotated role="control-shadow (raised controls, selected items)">
        <div className={`${RAISED_CONTROL} control-shadow`}>Button</div>
      </Annotated>
      <Annotated role="control-shadow-active (while pressed)">
        <div className={`${RAISED_CONTROL} control-shadow-active`}>Button</div>
      </Annotated>
      <Annotated role="control-shadow-subtle (Chip, Attachment)">
        <Chip>Chip</Chip>
      </Annotated>
      <Annotated role="input-shadow (inset, input wells)">
        <div className="flex h-8 w-48 items-center rounded-md border border-separator-secondary bg-surface-input px-3 text-body-md font-medium text-label input-shadow">
          Input
        </div>
      </Annotated>
    </div>
  </div>
);

export const Cards = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      A card takes card-shadow when it sits on the canvas. A clickable card adds
      a hover lift: Card with render.
    </Rule>
    <div className="rounded-xl bg-surface-canvas p-8">
      <div className="flex w-80 flex-col gap-2 rounded-md border border-separator-secondary bg-surface-card p-6 card-shadow">
        <span className="text-heading-md text-label">Support Triage</span>
        <ColumnLabel>card-shadow</ColumnLabel>
      </div>
    </div>
  </div>
);

export const Floating = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      The higher a surface floats, the deeper its shadow. Each belongs to one
      kind of surface.
    </Rule>
    <div className="grid grid-cols-2 gap-8 rounded-xl bg-surface-canvas p-8">
      <div className="flex h-28 flex-col gap-1 rounded-md border border-separator-secondary bg-surface-card p-4 overlay-shadow">
        <span className="text-body-md font-medium text-label">
          Menus, tooltips, toasts
        </span>
        <ColumnLabel>overlay-shadow</ColumnLabel>
      </div>
      <div className="flex h-28 flex-col gap-1 rounded-xl border border-separator-secondary bg-surface-dialog p-4 dialog-shadow">
        <span className="text-body-md font-medium text-label">
          Dialogs and popovers
        </span>
        <ColumnLabel>dialog-shadow</ColumnLabel>
      </div>
      <div className="flex h-28 flex-col gap-1 rounded-xl border border-separator-secondary bg-surface-card p-4 command-shadow">
        <span className="text-body-md font-medium text-label">
          Command menu
        </span>
        <ColumnLabel>command-shadow</ColumnLabel>
      </div>
      <div className="flex h-28 flex-col gap-1 rounded-xl border border-separator-secondary bg-surface-panel p-4 panel-shadow">
        <span className="text-body-md font-medium text-label">
          Persistent windows
        </span>
        <ColumnLabel>panel-shadow</ColumnLabel>
      </div>
    </div>
  </div>
);
