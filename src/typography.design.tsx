import { Annotated, Rule } from "../studio/DesignHelpers";
import { SpecimenRow } from "../studio/SpecimenRow";

export const meta = {
  title: "Typography",
  group: "Foundations",
  order: 1,
  description:
    "What text looks like: the font families, weights, size ramp, colors, and how a paragraph sets. Page Structure shows the sizes at work.",
};

export const Families = () => (
  <div>
    <SpecimenRow
      name="font-sans"
      className="font-sans text-title text-label"
      sample="Inter Variable — Aa Bb Cc 0123456789"
    />
    <SpecimenRow
      name="font-mono"
      className="font-mono text-title text-label"
      sample="IBM Plex Mono — Aa Bb Cc 0123456789"
    />
  </div>
);

export const Weights = () => (
  <div>
    <SpecimenRow
      name="font-regular"
      className="font-regular text-body text-label"
    />
    <SpecimenRow
      name="font-medium"
      className="font-medium text-body text-label"
    />
  </div>
);

const ROLES = [
  { name: "text-large-title", usage: "Page titles" },
  { name: "text-title", usage: "Card, section, and dialog titles" },
  { name: "text-body", usage: "Default text" },
  { name: "text-subhead", usage: "Dense rows" },
  {
    name: "text-caption",
    usage: "Component internals only: badges, tooltips, code, group labels",
  },
];

export const SizeRamp = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      Five sizes, each a type role. They are in rem, so browser zoom and the
      user's default font size scale the whole ramp.
    </Rule>
    <div>
      {ROLES.map(({ name, usage }) => (
        <SpecimenRow
          key={name}
          name={name}
          usage={usage}
          className={`${name} text-label`}
        />
      ))}
    </div>
  </div>
);

export const TextColors = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      Text takes a label role. Icons take a shape role instead; see Icon.
    </Rule>
    <div className="divide-y divide-separator-secondary">
      <Annotated role="label">
        <span className="text-body font-medium text-label">
          Revamp branch review generation
        </span>
      </Annotated>
      <Annotated role="label-secondary">
        <span className="text-body text-label-secondary">
          Supporting text people read: descriptions, metadata, captions
        </span>
      </Annotated>
      <Annotated role="label-tertiary">
        <span className="text-body text-label-tertiary">
          Group labels; placeholders and empty states, rarely
        </span>
      </Annotated>
      <Annotated role="label-link">
        <a href="#/typography" className="text-body text-label-link">
          View the pull request
        </a>
      </Annotated>
      <Annotated role="label-theme">
        <span className="text-body font-medium text-label-theme">
          Theme-tinted text: primary button labels, accents
        </span>
      </Annotated>
      <Annotated role="label-destructive">
        <span className="text-body text-label-destructive">
          The branch could not be merged
        </span>
      </Annotated>
      <Annotated role="label-shimmer (through shimmer-text)">
        <span className="text-body shimmer-text">Generating a summary…</span>
      </Annotated>
    </div>
  </div>
);

const PARAGRAPH =
  "Agents run on a schedule or when a trigger fires. Each run reads its inputs, follows the instructions in the prompt, and writes artifacts you can review before anything is published. Runs that fail keep their logs so you can see which step went wrong.";

function ParagraphSample({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-caption text-label-tertiary">
        {label}
      </span>
      {children}
    </div>
  );
}

export const Paragraph = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      Every role shares one line height, 1.5. Don't set leading on individual
      elements.
    </Rule>
    <div className="grid grid-cols-2 gap-8">
      <ParagraphSample label="text-body · secondary">
        <p className="text-body text-label-secondary">{PARAGRAPH}</p>
      </ParagraphSample>
      <ParagraphSample label="text-subhead · secondary">
        <p className="text-subhead text-label-secondary">{PARAGRAPH}</p>
      </ParagraphSample>
      <ParagraphSample label="text-large-title · two lines">
        <h3 className="max-w-64 text-large-title text-label">
          Weekly digest of repository changes
        </h3>
      </ParagraphSample>
      <ParagraphSample label="text-title · two lines">
        <h3 className="max-w-56 text-title text-label">
          Weekly digest of repository changes
        </h3>
      </ParagraphSample>
    </div>
  </div>
);
