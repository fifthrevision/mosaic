import { useState } from "react";
import { ColumnLabel, Example } from "../studio/DesignHelpers";
import { NumberInput } from "./number-input";
import { SettingsGroup, SettingsRow } from "./settings";

export const meta = {
  title: "Number Input",
  group: "Forms",
  description:
    "A field for one number, typed or stepped. Use it for sizes, counts and limits.",
};

const noop = () => {};

const COLUMNS = ["value", "placeholder", "at a limit", "disabled"] as const;

export const States = () => (
  <div className="grid grid-cols-[6rem_repeat(4,8rem)] items-center gap-x-4 gap-y-4">
    <span />
    {COLUMNS.map((column) => (
      <ColumnLabel key={column}>{column}</ColumnLabel>
    ))}
    <ColumnLabel>number input</ColumnLabel>
    <NumberInput aria-label="Font size" value={13} onChange={noop} />
    <NumberInput
      aria-label="Font size"
      value={null}
      onChange={noop}
      placeholder="13"
    />
    <NumberInput aria-label="Font size" value={32} max={32} onChange={noop} />
    <NumberInput aria-label="Font size" value={13} onChange={noop} disabled />
  </div>
);

export const Controlled = () => {
  const [size, setSize] = useState<number | null>(13);
  return (
    <div className="flex w-32 flex-col gap-2">
      <NumberInput
        aria-label="Font size"
        value={size}
        onChange={setSize}
        min={8}
        max={32}
      />
      <ColumnLabel>8 to 32 · value: {size ?? "null"}</ColumnLabel>
    </div>
  );
};

export const Committed = () => {
  const [seconds, setSeconds] = useState<number | null>(180);
  return (
    <div className="flex w-32 flex-col gap-2">
      <NumberInput
        aria-label="Wait"
        value={seconds}
        onCommit={setSeconds}
        min={0}
        step={30}
      />
      <ColumnLabel>once left · value: {seconds ?? "null"}</ColumnLabel>
    </div>
  );
};

export const EdgeCases = () => {
  const [ratio, setRatio] = useState<number | null>(1.7);
  const [budget, setBudget] = useState<number | null>(1250000);
  const [offset, setOffset] = useState<number | null>(-4);
  return (
    <div className="flex w-32 flex-col gap-6">
      <Example label="decimals (step 0.1)">
        <NumberInput
          aria-label="Line height"
          value={ratio}
          onChange={setRatio}
          min={1}
          max={3}
          step={0.1}
        />
      </Example>
      <Example label="large value, no limits">
        <NumberInput
          aria-label="Token budget"
          value={budget}
          onChange={setBudget}
          step={1000}
        />
      </Example>
      <Example label="negative">
        <NumberInput
          aria-label="Offset"
          value={offset}
          onChange={setOffset}
          min={-10}
          max={10}
        />
      </Example>
    </div>
  );
};

const DEFAULT_SIZE = 13;

export const InContext = () => {
  const [size, setSize] = useState(DEFAULT_SIZE);
  return (
    <Example label="settings (leave it empty to restore the default)">
      <div className="w-150 px-4">
        <SettingsGroup title="Source Code">
          <SettingsRow label="Font size" htmlFor="number-context-size">
            <NumberInput
              id="number-context-size"
              value={size}
              onChange={(next) => setSize(next ?? DEFAULT_SIZE)}
              min={8}
              max={32}
            />
          </SettingsRow>
        </SettingsGroup>
      </div>
    </Example>
  );
};
