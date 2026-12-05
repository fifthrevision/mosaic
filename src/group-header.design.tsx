import { Ellipsis, Plus } from "lucide-react";
import { useState } from "react";
import { Example } from "../studio/DesignHelpers";
import { Button } from "./button";
import { IconButton } from "./icon-button";
import { GroupHeader } from "./group-header";

export const meta = {
  title: "Group Header",
  group: "Layout",
  description:
    "Names the card or list below it: a small semibold secondary h3 with an optional description under it and an optional trailing action; collapsible when given open and onOpenChange",
};

function CollapsibleSample({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col">
      <GroupHeader
        title={title}
        action={action}
        open={open}
        onOpenChange={setOpen}
      />
      {open && <p className="text-body-md text-label">The group's content.</p>}
    </div>
  );
}

export const Variants = () => (
  <div className="flex w-120 flex-col gap-6">
    <Example label="title only">
      <GroupHeader title="Recent runs" />
    </Example>
    <Example label="description">
      <GroupHeader
        title="Inputs"
        description="What the agent was given for this run."
      />
    </Example>
    <Example label="description and action (the action sits on the description's last baseline)">
      <GroupHeader
        title="Trusted folders"
        description="Readview on other machines can open the codebases in these folders. Anything outside them stays private to this machine."
        action={
          <Button size="sm" icon={Plus}>
            Add folder
          </Button>
        }
      />
    </Example>
    <Example label="action (subtle Button, sm)">
      <GroupHeader
        title="Inputs"
        action={
          <Button size="sm" variant="subtle" icon={Plus}>
            Add
          </Button>
        }
      />
    </Example>
    <Example label="action (subtle IconButton, sm)">
      <GroupHeader
        title="Files"
        action={
          <IconButton
            icon={Ellipsis}
            variant="subtle"
            size="sm"
            aria-label="More"
          />
        }
      />
    </Example>
    <Example label="collapsible (open, onOpenChange)">
      <CollapsibleSample title="Finished (4)" />
    </Example>
    <Example label="collapsible with an action">
      <CollapsibleSample
        title="Inputs"
        action={
          <IconButton icon={Plus} variant="subtle" size="sm" aria-label="Add" />
        }
      />
    </Example>
  </div>
);

export const EdgeCases = () => (
  <div className="flex flex-col gap-6">
    <Example label="long title in a narrow column (no truncation)">
      <div className="w-56">
        <GroupHeader
          title="Environment variables shared with every agent"
          action={
            <Button size="sm" variant="subtle" icon={Plus}>
              Add
            </Button>
          }
        />
      </div>
    </Example>
  </div>
);

const INPUTS = [
  { name: "repository", type: "Text" },
  { name: "pull_request", type: "Number" },
  { name: "style_guide", type: "File" },
];

export const InContext = () => (
  <div className="flex w-120 flex-col gap-6">
    <Example label="above a card list">
      <div className="flex flex-col gap-1">
        <GroupHeader
          title="Inputs"
          action={
            <Button size="sm" variant="subtle" icon={Plus}>
              Add
            </Button>
          }
        />
        <div className="rounded-md border border-separator-secondary bg-surface-card card-shadow">
          {INPUTS.map((input) => (
            <div
              key={input.name}
              className="flex items-center justify-between border-b border-separator-secondary px-4 py-3 last:border-b-0"
            >
              <span className="font-mono text-body-md text-label">
                {input.name}
              </span>
              <span className="text-body-sm text-label-secondary">
                {input.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Example>
  </div>
);
