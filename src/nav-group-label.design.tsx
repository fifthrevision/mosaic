import { Bot, KeyRound, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Example } from "../studio/DesignHelpers";
import { IconButton } from "./icon-button";
import { NavGroupLabel } from "./nav-group-label";
import { NavItem } from "./nav-item";

export const meta = {
  title: "Group Label",
  group: "Navigation",
  description:
    "Names a group of NavItems in a sidebar: a 13px medium tertiary h3 with an optional trailing action, which can show only on hover; collapsible when given open and onOpenChange. On a page, use GroupHeader.",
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
