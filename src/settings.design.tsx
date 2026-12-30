import { Check, Copy, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Example } from "../studio/DesignHelpers";
import { Avatar } from "./avatar";
import { Button } from "./button";
import { Dialog } from "./dialog";
import { IconButton } from "./icon-button";
import { Input } from "./input";
import { Label } from "./label";
import { NumberInput } from "./number-input";
import { SegmentedControl } from "./segmented-control";
import { Select } from "./select";
import { SettingsRow, SettingsGroup } from "./settings";
import { Switch } from "./switch";
import { Textarea } from "./textarea";
import { useCopyToClipboard } from "./use-copy-to-clipboard";

export const meta = {
  title: "Settings",
  group: "Layout",
  description:
    "The layout for a settings page: groups of rows in cards, with the label on the left and the control on the right. Use it for any page of preferences.",
};

const APPEARANCE_OPTIONS = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

function AppearanceRow() {
  const [appearance, setAppearance] = useState<"system" | "light" | "dark">(
    "system",
  );
  return (
    <SettingsRow label="Appearance">
      <SegmentedControl
        aria-label="Appearance"
        options={APPEARANCE_OPTIONS}
        value={appearance}
        onChange={setAppearance}
      />
    </SettingsRow>
  );
}

function CopyableValue({ value }: { value: string }) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <div className="flex items-center gap-1">
      <span className="font-mono text-body-sm">{value}</span>
      <IconButton
        icon={Copy}
        size="sm"
        variant="subtle"
        aria-label="Copy"
        confirmation={copied ? { icon: Check, title: "Copied" } : undefined}
        onClick={() => void copy(value)}
      />
    </div>
  );
}

export const Variants = () => (
  <div className="flex w-200 flex-col gap-8 px-4">
    <Example label="control types (fields share a width)">
      <SettingsGroup title="Source code">
        <AppearanceRow />
        <SettingsRow label="Syntax theme" htmlFor="settings-syntax">
          <Select id="settings-syntax" defaultValue="github">
            <option value="github">GitHub</option>
            <option value="one-dark">One Dark</option>
            <option value="solarized">Solarized</option>
          </Select>
        </SettingsRow>
        <SettingsRow label="Font" htmlFor="settings-font">
          <Input id="settings-font" placeholder="IBM Plex Mono" />
        </SettingsRow>
        <SettingsRow
          label="Tab width"
          description="Spaces per tab when the file has no editorconfig."
          htmlFor="settings-tab-width"
        >
          <Input id="settings-tab-width" type="number" defaultValue={2} />
        </SettingsRow>
        <SettingsRow label="Wrap long lines" htmlFor="settings-wrap">
          <Switch id="settings-wrap" defaultChecked />
        </SettingsRow>
      </SettingsGroup>
    </Example>
    <Example label="switches with descriptions">
      <SettingsGroup
        title="Runs"
        description="Applies to every agent in this workspace."
      >
        <SettingsRow
          label="Stream responses"
          description="Show output as the agent writes it."
          htmlFor="settings-stream"
        >
          <Switch id="settings-stream" defaultChecked />
        </SettingsRow>
        <SettingsRow
          label="Require approval for file writes"
          description="Pause the run until someone approves each change."
          htmlFor="settings-approve"
        >
          <Switch id="settings-approve" />
        </SettingsRow>
      </SettingsGroup>
    </Example>
    <Example label="no title (one setting, or a group the page title names)">
      <SettingsGroup>
        <SettingsRow
          label="Launch automatically on login"
          htmlFor="settings-launch"
        >
          <Switch id="settings-launch" />
        </SettingsRow>
      </SettingsGroup>
    </Example>
    <Example label="footer">
      <SettingsGroup footer="AI services are used to write reviews and commit messages.">
        <SettingsRow label="Provider" htmlFor="settings-provider">
          <Select id="settings-provider" defaultValue="anthropic">
            <option value="anthropic">Anthropic</option>
            <option value="openai">OpenAI</option>
          </Select>
        </SettingsRow>
      </SettingsGroup>
    </Example>
    <Example label='layout="stacked" (long-form field)'>
      <SettingsGroup>
        <SettingsRow
          label="System prompt"
          description="Sent before every run."
          htmlFor="settings-prompt"
          layout="stacked"
        >
          <Textarea id="settings-prompt" rows={4} />
        </SettingsRow>
      </SettingsGroup>
    </Example>
    <Example label='layout="stacked" (single-line field that needs the width)'>
      <SettingsGroup title="Notifications">
        <SettingsRow
          label="Webhook URL"
          description="Receives a POST when a run finishes."
          htmlFor="settings-webhook"
          layout="stacked"
        >
          <Input
            id="settings-webhook"
            type="url"
            placeholder="https://example.com/hooks/runs"
          />
        </SettingsRow>
        <SettingsRow label="Notify on success" htmlFor="settings-notify">
          <Switch id="settings-notify" />
        </SettingsRow>
      </SettingsGroup>
    </Example>
  </div>
);

export const EdgeCases = () => (
  <div className="flex w-200 flex-col gap-8 px-4">
    <Example label="long label and description beside a switch">
      <SettingsGroup title="Permissions">
        <SettingsRow
          label="Allow agents to push directly to protected branches without review"
          description="Branch protection rules on the repository still apply. Turn this on only for agents that maintain generated files."
          htmlFor="settings-long"
        >
          <Switch id="settings-long" />
        </SettingsRow>
      </SettingsGroup>
    </Example>
    <Example label="width className on a field is overridden (w-full here)">
      <SettingsGroup title="Workspace">
        <SettingsRow label="Name" htmlFor="settings-workspace-name">
          <Input
            id="settings-workspace-name"
            className="w-full"
            defaultValue="Sunnyday"
          />
        </SettingsRow>
      </SettingsGroup>
    </Example>
  </div>
);

function AddHostDialog({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (host: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const host = draft.trim();
  const submit = () => {
    if (host === "") return;
    onAdd(host);
    onOpenChange(false);
  };
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onClosed={() => setDraft("")}
      size="small"
      initialFocus={inputRef}
    >
      <Dialog.Header>
        <Dialog.Title>Add a host</Dialog.Title>
        <Dialog.Description>
          Readview has to be running on that machine.
        </Dialog.Description>
      </Dialog.Header>
      <Dialog.Body className="flex flex-col gap-2">
        <Label htmlFor="settings-add-host">Host</Label>
        <Input
          ref={inputRef}
          id="settings-add-host"
          placeholder="Host name, user@host, or socket path"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
      </Dialog.Body>
      <Dialog.Actions>
        <Button variant="primary" disabled={host === ""} onClick={submit}>
          Add host
        </Button>
      </Dialog.Actions>
    </Dialog>
  );
}

function RemoteHosts() {
  const [hosts, setHosts] = useState([
    "studio.local",
    "chong@build-01.sunnyday.dev",
    "/var/run/readview/readview.sock",
  ]);
  const [adding, setAdding] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-heading-lg text-label">Remote Hosts</h1>
      <SettingsGroup>
        <SettingsRow
          label="Known hosts"
          description="Other machines whose codebases this one can open."
        >
          <Button icon={Plus} onClick={() => setAdding(true)}>
            Add…
          </Button>
        </SettingsRow>
        {hosts.length === 0 ? (
          <p className="px-4 py-3 text-body-md text-label-secondary">
            No remote hosts yet.
          </p>
        ) : (
          hosts.map((host) => (
            <div
              key={host}
              className="flex h-10 items-center justify-between gap-4 px-4"
            >
              <span className="truncate font-mono text-body-sm text-label">
                {host}
              </span>
              <IconButton
                icon={Trash2}
                size="sm"
                variant="subtle"
                bleed="end"
                aria-label={`Remove ${host}`}
                onClick={() =>
                  setHosts(hosts.filter((other) => other !== host))
                }
              />
            </div>
          ))
        )}
      </SettingsGroup>
      <AddHostDialog
        open={adding}
        onOpenChange={setAdding}
        onAdd={(host) =>
          setHosts(hosts.includes(host) ? hosts : [...hosts, host])
        }
      />
    </div>
  );
}

function MarkdownFontSize() {
  const [size, setSize] = useState<number | null>(15);
  return <NumberInput id="settings-md-size" value={size} onChange={setSize} />;
}

export const InContext = () => (
  <div className="flex w-200 flex-col gap-8 px-4">
    <Example label="profile page (editable and read-only rows)">
      <div className="flex flex-col gap-6">
        <h1 className="text-heading-lg text-label">Profile</h1>
        <SettingsGroup>
          <SettingsRow
            label="Profile photo"
            description="PNG, JPEG, or WebP, up to 10MB."
          >
            <Avatar name="Chong Han Chua" size="lg" />
          </SettingsRow>
          <SettingsRow label="Full name" htmlFor="settings-full-name">
            <Input id="settings-full-name" defaultValue="Chong Han Chua" />
          </SettingsRow>
          <SettingsRow label="Email address">chong@example.com</SettingsRow>
          <SettingsRow label="User ID">
            <CopyableValue value="usr_01HZX3K9QW" />
          </SettingsRow>
        </SettingsGroup>
      </div>
    </Example>
    <Example label="a list under its own row (add in a dialog; remove them all for the empty state)">
      <RemoteHosts />
    </Example>
    <Example label="several sections on a page">
      <div className="flex flex-col gap-8">
        <h1 className="text-heading-lg text-label">Appearance</h1>
        <SettingsGroup>
          <AppearanceRow />
        </SettingsGroup>
        <SettingsGroup
          title="Markdown"
          description="How .md files open and render."
        >
          <SettingsRow label="Open in preview" htmlFor="settings-md-preview">
            <Switch id="settings-md-preview" defaultChecked />
          </SettingsRow>
          <SettingsRow label="Font size" htmlFor="settings-md-size">
            <MarkdownFontSize />
          </SettingsRow>
        </SettingsGroup>
      </div>
    </Example>
  </div>
);
