import { Bot, KeyRound, Settings } from "lucide-react";
import { useState } from "react";
import { ColumnLabel, Example } from "../studio/DesignHelpers";
import { NavItem } from "./nav-item";
import { SectionHeader } from "./section-header";

export const meta = {
  title: "NavItem",
  group: "Navigation",
  description:
    "Sidebar row with an optional icon and an active state: a link, or asChild around a router link or a button",
};

const SIZES = ["md", "sm"] as const;
const VARIANTS = ["default", "selection"] as const;

export const States = () => (
  <div className="grid grid-cols-[6rem_repeat(3,12rem)] items-center gap-x-8 gap-y-4">
    <span />
    <ColumnLabel>rest</ColumnLabel>
    <ColumnLabel>active</ColumnLabel>
    <ColumnLabel>active, selection</ColumnLabel>
    {SIZES.map((size) => (
      <div key={size} className="contents">
        <ColumnLabel>{size}</ColumnLabel>
        <NavItem href="#" icon={Bot} size={size}>
          Agents
        </NavItem>
        <NavItem href="#" icon={Bot} size={size} active>
          Agents
        </NavItem>
        <NavItem href="#" icon={Bot} size={size} active variant="selection">
          Agents
        </NavItem>
      </div>
    ))}
  </div>
);

export const Content = () => (
  <div className="grid grid-cols-[repeat(3,12rem)] items-end gap-x-8 gap-y-4 pl-[8rem]">
    <Example label="no icon">
      <NavItem href="#">Agents</NavItem>
    </Example>
    <Example label="asChild (a router link, or a button for an action)">
      <NavItem asChild>
        <button type="button">Agents</button>
      </NavItem>
    </Example>
    <Example label="long label (fades, scrolls on hover)">
      <NavItem href="#" icon={Bot}>
        CFO Financial Intelligence Briefing Bot
      </NavItem>
    </Example>
  </div>
);

const ITEMS = [
  { key: "agents", label: "Agents", icon: Bot },
  { key: "api-keys", label: "API Keys", icon: KeyRound },
  { key: "settings", label: "Settings", icon: Settings },
];

function Sidebar({
  variant,
  size,
}: {
  variant: (typeof VARIANTS)[number];
  size: (typeof SIZES)[number];
}) {
  const [current, setCurrent] = useState("agents");
  return (
    <nav className="flex w-56 flex-col gap-0.5 rounded-md bg-surface-shell px-4 py-2">
      <SectionHeader title="Workspace" />
      {ITEMS.map((item) => (
        <NavItem
          key={item.key}
          href="#"
          icon={item.icon}
          variant={variant}
          size={size}
          active={current === item.key}
          onClick={(event) => {
            event.preventDefault();
            setCurrent(item.key);
          }}
        >
          {item.label}
        </NavItem>
      ))}
    </nav>
  );
}

export const InContext = () => (
  <div className="grid grid-cols-[6rem_repeat(2,max-content)] items-start gap-x-8 gap-y-4">
    <span />
    <ColumnLabel>default: places in the app</ColumnLabel>
    <ColumnLabel>selection: one item picked from a list</ColumnLabel>
    {SIZES.map((size) => (
      <div key={size} className="contents">
        <ColumnLabel>{size}</ColumnLabel>
        {VARIANTS.map((variant) => (
          <Sidebar key={variant} variant={variant} size={size} />
        ))}
      </div>
    ))}
  </div>
);
