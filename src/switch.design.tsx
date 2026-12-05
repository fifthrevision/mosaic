import { useState } from "react";
import { ColumnLabel, Example } from "../studio/DesignHelpers";
import { Label } from "./label";
import { SettingsRow, SettingsGroup } from "./settings";
import { Switch } from "./switch";

export const meta = {
  title: "Switch",
  group: "Forms",
  description:
    "An on/off control. Use it for a setting that takes effect as soon as it is flipped.",
};

export const States = () => (
  <div className="grid grid-cols-[6rem_repeat(2,7rem)] items-center gap-y-4">
    <span />
    <ColumnLabel>off</ColumnLabel>
    <ColumnLabel>on</ColumnLabel>
    {[false, true].map((disabled) => (
      <div key={String(disabled)} className="contents">
        <ColumnLabel>{disabled ? "disabled" : "enabled"}</ColumnLabel>
        <Switch disabled={disabled} aria-label="Off" />
        <Switch disabled={disabled} defaultChecked aria-label="On" />
      </div>
    ))}
  </div>
);

function ControlledSwitch() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <Switch
        checked={checked}
        onCheckedChange={setChecked}
        aria-label="Stream responses"
      />
      <ColumnLabel>checked: {String(checked)}</ColumnLabel>
    </div>
  );
}

export const Toggle = () => <ControlledSwitch />;

export const EdgeCases = () => (
  <div className="flex flex-col gap-6">
    <Example label="label wraps, switch stays top-aligned">
      <div className="flex w-80 items-start justify-between gap-4">
        <Label htmlFor="switch-long" className="text-body-md text-label">
          Retry failed tool calls automatically before reporting the run as
          failed
        </Label>
        <Switch id="switch-long" className="mt-0.5" defaultChecked />
      </div>
    </Example>
    <Example label="leading switch, label after">
      <Label className="inline-flex items-center gap-2 text-body-md font-regular text-label">
        <Switch />
        Show archived agents
      </Label>
    </Example>
  </div>
);

const SETTINGS = [
  {
    id: "switch-stream",
    label: "Stream responses",
    description: "Show output as the agent writes it.",
    defaultChecked: true,
  },
  {
    id: "switch-memory",
    label: "Remember past runs",
    description: "Include summaries of the last five runs as context.",
    defaultChecked: false,
  },
  {
    id: "switch-approve",
    label: "Require approval for file writes",
    description: "Pause the run until someone approves each change.",
    defaultChecked: true,
  },
];

export const InContext = () => (
  <div className="flex flex-col gap-6">
    <Example label="settings rows (SettingsGroup, SettingsRow)">
      <div className="w-150 px-4">
        <SettingsGroup title="Runs">
          {SETTINGS.map((setting) => (
            <SettingsRow
              key={setting.id}
              label={setting.label}
              description={setting.description}
              htmlFor={setting.id}
            >
              <Switch id={setting.id} defaultChecked={setting.defaultChecked} />
            </SettingsRow>
          ))}
        </SettingsGroup>
      </div>
    </Example>
    <Example label="agent list row (disabled while the agent is running)">
      <div className="flex w-120 items-center justify-between rounded-md border border-separator-secondary bg-surface-card px-4 py-3 card-shadow">
        <div className="flex flex-col">
          <span className="text-body-md text-label">
            Nightly Dependency Audit
          </span>
          <span className="text-body-sm text-label-secondary">
            Running now · started 2 minutes ago
          </span>
        </div>
        <Switch disabled defaultChecked aria-label="Enabled" />
      </div>
    </Example>
  </div>
);
