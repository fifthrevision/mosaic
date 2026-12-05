import { CircleX, TriangleAlert } from "lucide-react";
import { Annotated, Rule } from "../studio/DesignHelpers";
import { Chip } from "./chip";

export const meta = {
  title: "Separators",
  group: "Foundations",
  order: 3,
  description:
    "The colors for borders and dividers, each shown on the thing it outlines. Use it to pick the line for a card edge, a row divider or an input.",
};

export const Roles = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      Secondary is the default for borders and row dividers. Primary is the
      stronger rule. Translucent variants go on content of unknown color.
    </Rule>
    <div className="divide-y divide-separator-secondary">
      <Annotated role="separator-secondary (borders, row dividers)">
        <div className="w-64 rounded-md border border-separator-secondary bg-surface-card">
          <div className="border-b border-separator-secondary px-3 py-2 text-body-md text-label">
            First row
          </div>
          <div className="px-3 py-2 text-body-md text-label">Second row</div>
        </div>
      </Annotated>
      <Annotated role="separator-primary (table header rule)">
        <div className="w-64">
          <div className="border-b border-separator-primary py-1.5 text-body-sm font-medium text-label-secondary">
            Name
          </div>
          <div className="py-1.5 text-body-md text-label">
            grace@example.com
          </div>
        </div>
      </Annotated>
      <Annotated role="separator-primary-translucent (over unknown content)">
        <div className="size-10 rounded-full border border-separator-primary-translucent bg-linear-to-br from-purple-400 to-mandarin-400" />
      </Annotated>
      <Annotated role="separator-warning">
        <Chip tone="warning" icon={TriangleAlert}>
          Out of date
        </Chip>
      </Annotated>
      <Annotated role="separator-destructive">
        <Chip tone="destructive" icon={CircleX}>
          Failed
        </Chip>
      </Annotated>
    </div>
  </div>
);
