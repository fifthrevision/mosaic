import { Plus } from "lucide-react";
import { Annotated, Rule } from "../studio/DesignHelpers";
import { Button } from "./button";
import { Card } from "./card";
import { SectionHeader } from "./section-header";

export const meta = {
  title: "Page Structure",
  group: "Foundations",
  order: 6,
  description:
    "How a page is built from the foundations: three levels of heading, and the ways they stack over prose and cards",
};

export const Levels = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      A page uses at most three looks, each a step away from the next. Most
      pages need two: a page title over group labels, or a page title over
      headings.
    </Rule>
    <div className="divide-y divide-separator-secondary">
      <Annotated role="text-large-title text-label">
        <div className="flex flex-col gap-1">
          <p className="text-large-title text-label">Page title</p>
          <p className="text-body text-label-secondary">
            One per view: the page, or the pane of a settings dialog
          </p>
        </div>
      </Annotated>
      <Annotated role="text-title text-label">
        <div className="flex flex-col gap-1">
          <p className="text-title text-label">Heading</p>
          <p className="text-body text-label-secondary">
            A section with prose or controls under it; card and dialog titles
          </p>
        </div>
      </Annotated>
      <Annotated role="SectionHeader">
        <div className="flex flex-col gap-1">
          <SectionHeader title="Group label" />
          <p className="text-body text-label-secondary">
            Labels a list, table, or card below it; can carry an action
          </p>
        </div>
      </Annotated>
    </div>
  </div>
);

function SampleCard({ rows }: { rows: [string, string][] }) {
  return (
    <Card>
      {rows.map(([name, value]) => (
        <div
          key={name}
          className="flex justify-between border-b border-separator-secondary px-4 py-2 text-body last:border-b-0"
        >
          <span className="font-medium text-label">{name}</span>
          <span className="text-label-secondary">{value}</span>
        </div>
      ))}
    </Card>
  );
}

export const TitleOverHeadings = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      A heading (text-title) sits over prose or controls. A view with headings
      always has a page title (text-large-title) above them, one per view.
    </Rule>
    <div className="flex max-w-xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
      <h1 className="text-large-title text-label">AI</h1>
      <div className="flex flex-col gap-2">
        <h2 className="text-title text-label">R5V0 Go</h2>
        <p className="text-body text-label-secondary">
          R5V0 Go runs Readview's AI features for you, with no API key to set
          up. Sign in with GitHub or Google to get a free account.
        </p>
      </div>
      <hr className="border-separator-primary" />
      <div className="flex flex-col gap-2">
        <h2 className="text-title text-label">Model</h2>
        <p className="text-body text-label-secondary">
          The model that writes walkthroughs and commit messages.
        </p>
      </div>
    </div>
  </div>
);

export const TitleOverGroupLabels = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      A group label (SectionHeader) names the list, table or card below it and
      can carry an action. Text sits flush on the column edge; the card hangs
      8px past it, so its rows line up 8px in.
    </Rule>
    <div className="flex max-w-xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
      <h1 className="text-large-title text-label">Run 28d9620e</h1>
      <div className="flex flex-col gap-1">
        <SectionHeader
          title="Evaluations"
          action={
            <Button variant="subtle" size="sm">
              View all
            </Button>
          }
        />
        <SampleCard
          rows={[
            ["instruction.quality", "0.38"],
            ["plan.adherence", "0.52"],
          ]}
        />
      </div>
      <div className="flex flex-col gap-1">
        <SectionHeader title="Details" />
        <SampleCard
          rows={[
            ["Model", "Claude Sonnet 4.6"],
            ["Duration", "37.5s"],
          ]}
        />
      </div>
    </div>
  </div>
);

export const AllThreeLevels = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      All three levels: page title, headings, and group labels under each
      heading. A subtle button bleeds to the column edge so its label lines up
      with the text.
    </Rule>
    <div className="flex max-w-3xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
      <h1 className="text-large-title text-label">Workspace</h1>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-title text-label">Members</h2>
          <p className="text-body text-label-secondary">
            Members can run agents and review their output. Admins also manage
            billing and connectors.
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <SectionHeader title="Active" />
          <SampleCard
            rows={[
              ["Chong Han Chua", "Admin"],
              ["Ada Lovelace", "Member"],
            ]}
          />
        </div>
        <div className="flex flex-col gap-1">
          <SectionHeader title="Pending invites" />
          <SampleCard rows={[["grace@example.com", "Sent 2d ago"]]} />
        </div>
        <div>
          <Button variant="subtle" size="sm" icon={Plus} bleed="start">
            Invite member
          </Button>
        </div>
      </div>
      <hr className="border-separator-primary" />
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-title text-label">Connectors</h2>
          <p className="text-body text-label-secondary">
            Services every agent in this workspace can reach.
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <SectionHeader title="Installed" />
          <SampleCard
            rows={[
              ["GitHub", "3 repositories"],
              ["Linear", "1 team"],
            ]}
          />
        </div>
      </div>
    </div>
  </div>
);
