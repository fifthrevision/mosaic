import { Bot, KeyRound, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Example } from "../studio/DesignHelpers";
import { IconButton } from "./icon-button";
import { NavEmptyState } from "./nav-empty-state";
import { NavGroupLabel } from "./nav-group-label";
import { NavItem } from "./nav-item";

export const meta = {
  title: "Group Label",
  group: "Navigation",
  description:
    "The label above a group of items in a sidebar. Use it to name the group; it can carry an action for the group and can collapse it.",
};

const ITEMS = [
  { key: "agents", label: "Agents", icon: Bot },
  { key: "secrets", label: "Secrets", icon: KeyRound },
  { key: "settings", label: "Settings", icon: Settings },
];

function NavItems() {
  return ITEMS.map((item) => (
    <NavItem key={item.key} href="#" icon={item.icon}>
      {item.label}
    </NavItem>
  ));
}

function SidebarFrame({ children }: { children: React.ReactNode }) {
  return (
    <nav className="flex w-56 flex-col gap-0.5 rounded-md bg-surface-shell px-4 py-2">
      {children}
    </nav>
  );
}

function CollapsibleGroup() {
  const [open, setOpen] = useState(true);
  return (
    <SidebarFrame>
      <NavGroupLabel title="Workspace" open={open} onOpenChange={setOpen} />
      {open && <NavItems />}
    </SidebarFrame>
  );
}

export const Variants = () => (
  <div className="flex flex-wrap items-start gap-8">
    <Example label="title only">
      <SidebarFrame>
        <NavGroupLabel title="Workspace" />
        <NavItems />
      </SidebarFrame>
    </Example>
    <Example label="action (subtle IconButton, sm)">
      <SidebarFrame>
        <NavGroupLabel
          title="Workspace"
          action={
            <IconButton
              icon={Plus}
              variant="subtle"
              size="sm"
              bleed="end"
              aria-label="Add"
            />
          }
        />
        <NavItems />
      </SidebarFrame>
    </Example>
    <Example label='actionVisibility="hover" (hover or tab to it)'>
      <SidebarFrame>
        <NavGroupLabel
          title="Workspace"
          actionVisibility="hover"
          action={
            <IconButton
              icon={Plus}
              variant="subtle"
              size="sm"
              bleed="end"
              aria-label="Add"
            />
          }
        />
        <NavItems />
      </SidebarFrame>
    </Example>
    <Example label="collapsible (open, onOpenChange)">
      <CollapsibleGroup />
    </Example>
  </div>
);

export const EdgeCases = () => (
  <Example label="long title fades out">
    <SidebarFrame>
      <NavGroupLabel title="Environment variables shared with every agent" />
      <NavItems />
    </SidebarFrame>
  </Example>
);

export const EmptyGroup = () => (
  <div className="flex flex-wrap items-start gap-8">
    <Example label="no items yet">
      <SidebarFrame>
        <NavGroupLabel title="Open Codebases" />
        <NavEmptyState>None open on this machine.</NavEmptyState>
      </SidebarFrame>
    </Example>
    <Example label="beside a group with items">
      <nav className="flex w-56 flex-col gap-4 rounded-md bg-surface-shell px-4 py-2">
        <section className="flex flex-col gap-0.5">
          <NavGroupLabel title="Workspace" />
          <NavItems />
        </section>
        <section className="flex flex-col gap-0.5">
          <NavGroupLabel title="Open Codebases" />
          <NavEmptyState>None open on this machine.</NavEmptyState>
        </section>
      </nav>
    </Example>
    <Example label="sm, over sm items">
      <SidebarFrame>
        <NavGroupLabel title="Recent" />
        <NavEmptyState size="sm">No recent runs.</NavEmptyState>
      </SidebarFrame>
    </Example>
  </div>
);
