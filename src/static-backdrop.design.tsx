import { Example } from "../studio/DesignHelpers";
import { Card } from "./card";
import { StaticBackdrop } from "./static-backdrop";

export const meta = {
  title: "StaticBackdrop",
  group: "Feedback",
  description:
    "Television static behind an empty area. The grain holds still until the pointer moves across it, then flickers and settles again.",
};

export const Variants = () => (
  <div className="flex w-120 flex-col gap-6">
    <Example label="in a card (move the pointer across it)">
      <Card className="relative isolate flex min-h-50 items-center justify-center">
        <StaticBackdrop />
        <p className="text-body-md text-label-tertiary">
          No agents yet. Create one to get started.
        </p>
      </Card>
    </Example>
  </div>
);

export const EdgeCases = () => (
  <div className="flex w-240 flex-col gap-6">
    <Example label="large area">
      <Card className="relative isolate flex h-120 items-center justify-center">
        <StaticBackdrop />
        <p className="text-body-md text-label-tertiary">
          No runs yet. Runs show up here as they start.
        </p>
      </Card>
    </Example>
    <Example label='className="opacity-15" for stronger grain'>
      <Card className="relative isolate flex min-h-50 items-center justify-center">
        <StaticBackdrop className="opacity-15" />
        <p className="text-body-md text-label-tertiary">No secrets.</p>
      </Card>
    </Example>
  </div>
);
