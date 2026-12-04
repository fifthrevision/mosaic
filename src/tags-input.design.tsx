import { useState } from "react";
import { ColumnLabel, Example } from "../studio/DesignHelpers";
import { Label } from "./label";
import { TagsInput } from "./tags-input";

export const meta = {
  title: "Tags Input",
  group: "Forms",
  description:
    "Free-text chips input. Commits on Enter, Tab, a separator character, blur, and paste; tags that fail validate stay in the value, shown in red.",
};

const noop = () => {};

const LABEL_MAX_LENGTH = 20;

function labelTooLong(tag: string) {
  return tag.length > LABEL_MAX_LENGTH
    ? `Longer than ${LABEL_MAX_LENGTH} characters`
    : undefined;
}

const COLUMNS = ["empty", "valid", "invalid", "disabled"] as const;

export const States = () => (
  <div className="grid grid-cols-[6rem_repeat(4,16rem)] items-start gap-x-4 gap-y-4">
    <span />
    {COLUMNS.map((column) => (
      <ColumnLabel key={column}>{column}</ColumnLabel>
    ))}
    <ColumnLabel>tags input</ColumnLabel>
    <TagsInput value={[]} onChange={noop} />
    <TagsInput value={["backend", "on call"]} onChange={noop} />
    <TagsInput
      value={["backend", "a label that runs far too long"]}
      onChange={noop}
      validate={labelTooLong}
    />
    <TagsInput value={["backend"]} onChange={noop} disabled />
  </div>
);

export const Controlled = () => {
  const [tags, setTags] = useState<string[]>(["backend"]);
  return (
    <div className="flex w-96 flex-col gap-2">
      <TagsInput value={tags} onChange={setTags} />
      <ColumnLabel>{tags.length} added</ColumnLabel>
    </div>
  );
};

export const EdgeCases = () => {
  const [many, setMany] = useState<string[]>([
    "backend",
    "frontend",
    "infrastructure",
    "on call",
    "needs design",
    "good first issue",
  ]);
  const [long, setLong] = useState<string[]>([
    "release-notifications-for-the-platform-team",
  ]);
  const [spaced, setSpaced] = useState<string[]>(["v2.1.0"]);
  return (
    <div className="flex w-80 flex-col gap-6">
      <Example label="many chips wrap (w-80)">
        <TagsInput value={many} onChange={setMany} />
      </Example>
      <Example label="long tag truncates">
        <TagsInput value={long} onChange={setLong} />
      </Example>
      <Example label="space and comma both commit">
        <TagsInput
          value={spaced}
          onChange={setSpaced}
          separators={[",", " "]}
          placeholder="Add version…"
        />
      </Example>
    </div>
  );
};

export const InContext = () => {
  const [labels, setLabels] = useState<string[]>(["backend", "on call"]);
  return (
    <Example label="issue labels (over 20 characters is invalid)">
      <div className="flex w-120 flex-col gap-1.5">
        <Label htmlFor="tags-context-labels">Labels</Label>
        <TagsInput
          id="tags-context-labels"
          value={labels}
          onChange={setLabels}
          validate={labelTooLong}
          placeholder="Add label…"
        />
      </div>
    </Example>
  );
};
