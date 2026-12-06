import { useState } from "react";
import { Example, Rule } from "../studio/DesignHelpers";
import { Card } from "./card";
import { Disclosure, DisclosurePanel, DisclosureTrigger } from "./disclosure";

export const meta = {
  title: "Disclosure",
  group: "Layout",
  description:
    "A row that opens to show more underneath it. Use it for detail that most people skip, such as the raw output behind a summary line.",
};

const EVALUATIONS = [
  {
    dimension: "instruction.quality",
    source: "judge",
    score: "0.38",
    body: '{\n  "score": 0.38,\n  "reason": "The plan skipped the changelog step."\n}',
  },
  {
    dimension: "plan.adherence",
    source: "judge",
    score: "0.52",
    body: '{\n  "score": 0.52,\n  "reason": "Two of four steps ran in order."\n}',
  },
  {
    dimension: "output.format",
    source: "rule",
    score: "1.00",
    body: '{\n  "score": 1,\n  "reason": "Valid markdown with the required headings."\n}',
  },
];

function EvaluationContent({
  evaluation,
}: {
  evaluation: (typeof EVALUATIONS)[number];
}) {
  return (
    <>
      <span className="w-40 shrink-0 truncate font-medium">
        {evaluation.dimension}
      </span>
      <span className="min-w-0 flex-1 truncate text-label-secondary">
        {evaluation.source}
      </span>
      <span className="shrink-0 font-medium tabular-nums">
        {evaluation.score}
      </span>
    </>
  );
}

function EvaluationBody({ body }: { body: string }) {
  return (
    <pre className="overflow-x-auto rounded-md bg-surface-input p-3 font-mono text-body-sm whitespace-pre-wrap text-label-secondary">
      {body}
    </pre>
  );
}

export const InCard = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      The whole row is the button; the chevron turns when it opens. The row
      holds anything, laid out in a line. The disclosure draws no surface of its
      own; put a stack of them in a Card for one.
    </Rule>
    <div className="rounded-xl bg-surface-canvas p-8">
      <Card>
        {EVALUATIONS.map((evaluation, index) => (
          <Disclosure key={evaluation.dimension} defaultOpen={index === 0}>
            <DisclosureTrigger>
              <EvaluationContent evaluation={evaluation} />
            </DisclosureTrigger>
            <DisclosurePanel>
              <EvaluationBody body={evaluation.body} />
            </DisclosurePanel>
          </Disclosure>
        ))}
      </Card>
    </div>
  </div>
);

function ControlledDisclosure() {
  const [open, setOpen] = useState(false);
  return (
    <Disclosure open={open} onOpenChange={setOpen}>
      <DisclosureTrigger>
        <span className="min-w-0 flex-1 truncate font-medium">
          {open ? "Open" : "Closed"}
        </span>
      </DisclosureTrigger>
      <DisclosurePanel>
        <p className="text-label-secondary">
          The panel lines up with the row's content, past the chevron.
        </p>
      </DisclosurePanel>
    </Disclosure>
  );
}

export const Variants = () => (
  <div className="flex max-w-2xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
    <Example label="no card">
      <div>
        {EVALUATIONS.slice(0, 2).map((evaluation) => (
          <Disclosure key={evaluation.dimension}>
            <DisclosureTrigger>
              <EvaluationContent evaluation={evaluation} />
            </DisclosureTrigger>
            <DisclosurePanel>
              <EvaluationBody body={evaluation.body} />
            </DisclosurePanel>
          </Disclosure>
        ))}
      </div>
    </Example>
    <Example label="controlled (open / onOpenChange)">
      <Card>
        <ControlledDisclosure />
      </Card>
    </Example>
  </div>
);
