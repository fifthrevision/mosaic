import { Example, Rule } from "../studio/DesignHelpers";
import { SpecimenRow } from "../studio/SpecimenRow";
import { Card } from "./card";

export const meta = {
  title: "Reading",
  group: "Foundations",
  order: 7,
  description:
    "A surface made to be read at length, such as an article or a generated review. It replaces the interface sizes and the page structure with larger type and its own spacing.",
};

const READING_ROLES = [
  { name: "text-heading-lg", usage: "The document's title" },
  { name: "text-heading-md", usage: "Headings in the document" },
  { name: "text-body-md", usage: "Paragraphs" },
  { name: "text-body-sm", usage: "Eyebrows and source lines" },
];

const SIZE_SAMPLE = "Weekly digest of repository changes";

export const Sizes = () => (
  <div className="flex flex-col gap-6">
    <Rule>
      The container takes reading-area. The roles keep their names and step up
      inside it. Prose loosens to a 1.6 line height and the two headings tighten
      to 1.25. Subhead keeps its size.
    </Rule>
    <Example label="interface">
      <div>
        {READING_ROLES.map(({ name, usage }) => (
          <SpecimenRow
            key={name}
            name={name}
            usage={usage}
            className={`${name} text-label`}
            sample={SIZE_SAMPLE}
          />
        ))}
      </div>
    </Example>
    <Example label="inside reading-area">
      <div className="reading-area">
        {READING_ROLES.map(({ name, usage }) => (
          <SpecimenRow
            key={name}
            name={name}
            usage={usage}
            className={`${name} text-label`}
            sample={SIZE_SAMPLE}
          />
        ))}
      </div>
    </Example>
  </div>
);

const PARAGRAPH =
  "Agents run on a schedule or when a trigger fires. Each run reads its inputs, follows the instructions in the prompt, and writes artifacts you can review before anything is published.";

const GAP_HEIGHT = {
  "gap-2": "h-2",
  "gap-4": "h-4",
  "gap-6": "h-6",
  "gap-8": "h-8",
} as const;

function Gap({
  step,
  between,
}: {
  step: keyof typeof GAP_HEIGHT;
  between: string;
}) {
  return (
    <div className={`relative ${GAP_HEIGHT[step]}`}>
      <div className="absolute inset-0 bg-shape-theme/15" />
      <span className="absolute top-1/2 left-full ml-4 -translate-y-1/2 font-mono text-body-xs whitespace-nowrap text-label-secondary">
        {step} · {between}
      </span>
    </div>
  );
}

export const Article = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      Gaps come in four steps of the 16px body size, marked here as bands. Pick
      by how the two things relate, not by what they are. A block of interface
      inside the prose, such as a card of rows, takes interface-area to go back
      to the interface sizes.
    </Rule>
    <div className="rounded-xl bg-surface-canvas p-8">
      <article className="reading-area flex max-w-[44rem] flex-col">
        <h1 className="text-heading-lg text-label">
          Weekly digest of repository changes across the agents, evaluations and
          billing services
        </h1>
        <Gap step="gap-4" between="a heading and its text" />
        <p className="text-body-md text-label">{PARAGRAPH}</p>
        <Gap step="gap-8" between="one section and the next" />
        <p className="text-body-sm text-label-secondary">Change 1</p>
        <Gap step="gap-2" between="an eyebrow and its title" />
        <h2 className="text-heading-md text-label">
          Runs keep their logs when they fail, so you can see which step went
          wrong and retry from there
        </h2>
        <Gap step="gap-4" between="a heading and its text" />
        <p className="text-body-md text-label">{PARAGRAPH}</p>
        <Gap step="gap-4" between="one paragraph and the next" />
        <p className="text-body-md text-label">
          Runs that fail keep their logs so you can see which step went wrong.
        </p>
        <Gap step="gap-6" between="prose and a card" />
        <div className="interface-area">
          <Card>
            <div className="flex justify-between border-b border-separator-secondary px-4 py-2 text-body-md">
              <span className="font-medium text-label">Model</span>
              <span className="text-label-secondary">Claude Sonnet 4.6</span>
            </div>
            <div className="flex justify-between px-4 py-2 text-body-md">
              <span className="font-medium text-label">Duration</span>
              <span className="text-label-secondary">37.5s</span>
            </div>
          </Card>
        </div>
      </article>
    </div>
  </div>
);
