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
      className="font-sans text-heading-md text-label"
      sample="Inter Variable — Aa Bb Cc 0123456789"
    />
    <SpecimenRow
      name="font-mono"
      className="font-mono text-heading-md text-label"
      sample="IBM Plex Mono — Aa Bb Cc 0123456789"
    />
  </div>
);

export const Weights = () => (
  <div>
    <SpecimenRow
      name="font-regular"
      className="font-regular text-body-md text-label"
    />
    <SpecimenRow
      name="font-medium"
      className="font-medium text-body-md text-label"
    />
  </div>
);

const RAMP = [
  {
    category: "Heading",
    steps: [
      { name: "text-heading-lg", usage: "18px semibold. Page titles" },
      { name: "text-heading-md", usage: "16px medium. Headings in a page" },
    ],
  },
  {
    category: "Body",
    steps: [
      { name: "text-body-lg", usage: "16px. Large input text" },
      { name: "text-body-md", usage: "14px. Default text" },
      { name: "text-body-sm", usage: "13px. Dense rows" },
      {
        name: "text-body-xs",
        usage: "12px. Component internals only: badges, tooltips, code",
      },
    ],
  },
];

export const SizeRamp = () => (
  <div className="flex flex-col gap-6">
    <Rule>
      The ramp is sizes only: a category and a step, md being the one to reach
      for. Sizes are in rem, so browser zoom and the user's default font size
      scale the whole ramp.
    </Rule>
    {RAMP.map(({ category, steps }) => (
      <div key={category} className="flex flex-col gap-2">
        <span className="font-mono text-body-xs text-label-tertiary">
          {category}
        </span>
        <div>
          {steps.map(({ name, usage }) => (
            <SpecimenRow
              key={name}
              name={name}
              usage={usage}
              className={`${name} text-label`}
            />
          ))}
        </div>
      </div>
    ))}
  </div>
);

const ROLES = [
  {
    name: "type-page-title",
    step: "text-heading-lg",
    adds: "primary",
    usage: "The one title of a page",
  },
  {
    name: "type-section-heading",
    step: "text-heading-md",
    adds: "primary",
    usage: "Headings in a page; dialog titles",
  },
  {
    name: "type-description",
    step: "text-body-md",
    adds: "secondary",
    usage: "Under a section heading; in dialogs",
  },
  {
    name: "type-name",
    step: "text-body-md",
    adds: "medium, primary",
    usage: "Entity names, input values, row titles",
  },
  {
    name: "type-group-header",
    step: "text-body-sm",
    adds: "semibold, secondary",
    usage: "Names the card or list below it",
  },
  {
    name: "type-detail",
    step: "text-body-sm",
    adds: "secondary",
    usage: "A short fact beside or under a name: file size, menu subtitle",
  },
  {
    name: "type-field-label",
    step: "text-body-sm",
    adds: "medium, secondary",
    usage: "Names the field below it",
  },
  {
    name: "type-nav-group-label",
    step: "text-body-sm",
    adds: "medium, tertiary",
    usage: "Names a group of nav items in a sidebar",
  },
];

export const Roles = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      A role names a use, and is a ramp step plus a weight and a color. Use the
      role when the text is one of these; otherwise take a step from the ramp.
    </Rule>
    <div className="grid grid-cols-[13rem_9rem_auto_1fr] items-baseline gap-x-6 gap-y-3">
      {ROLES.map((role) => (
        <div key={role.name} className="contents">
          <span className="font-mono text-body-sm text-label">{role.name}</span>
          <span className="font-mono text-body-sm text-label-secondary">
            {role.step}
          </span>
          <span className={`${role.name} whitespace-nowrap`}>
            Revamp branch review generation
          </span>
          <span className="text-body-sm text-label-secondary">
            {role.usage}
            <br />
            <span className="text-label-tertiary">adds {role.adds}</span>
          </span>
        </div>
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
        <span className="text-body-md font-medium text-label">
          Revamp branch review generation
        </span>
      </Annotated>
      <Annotated role="label-secondary">
        <span className="text-body-md text-label-secondary">
          Supporting text people read: descriptions, metadata, captions
        </span>
      </Annotated>
      <Annotated role="label-tertiary">
        <span className="text-body-md text-label-tertiary">
          Group labels; placeholders and empty states, rarely
        </span>
      </Annotated>
      <Annotated role="label-link">
        <a href="#/typography" className="text-body-md text-label-link">
          View the pull request
        </a>
      </Annotated>
      <Annotated role="label-theme">
        <span className="text-body-md font-medium text-label-theme">
          Theme-tinted text: primary button labels, accents
        </span>
      </Annotated>
      <Annotated role="label-destructive">
        <span className="text-body-md text-label-destructive">
          The branch could not be merged
        </span>
      </Annotated>
      <Annotated role="label-shimmer (through shimmer-text)">
        <span className="text-body-md shimmer-text">Generating a summary…</span>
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
      <span className="font-mono text-body-xs text-label-tertiary">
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
      <ParagraphSample label="text-body-md · secondary">
        <p className="text-body-md text-label-secondary">{PARAGRAPH}</p>
      </ParagraphSample>
      <ParagraphSample label="text-body-sm · secondary">
        <p className="text-body-sm text-label-secondary">{PARAGRAPH}</p>
      </ParagraphSample>
      <ParagraphSample label="text-heading-lg · two lines">
        <h3 className="max-w-64 text-heading-lg text-label">
          Weekly digest of repository changes
        </h3>
      </ParagraphSample>
      <ParagraphSample label="text-heading-md · two lines">
        <h3 className="max-w-56 text-heading-md text-label">
          Weekly digest of repository changes
        </h3>
      </ParagraphSample>
    </div>
  </div>
);
