import { Plus } from "lucide-react";
import { Annotated, Rule } from "../studio/DesignHelpers";
import { Breadcrumb, BreadcrumbItem } from "./breadcrumb";
import { Button } from "./button";
import { Card } from "./card";
import { GroupHeader } from "./group-header";

export const meta = {
  title: "Page Structure",
  group: "Foundations",
  order: 6,
  description:
    "How a page is put together: the three levels of heading and how they sit over text and cards. Use it when laying out a new page.",
};

export const Levels = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      A page uses at most three looks, each a step away from the next. Most
      pages need two: a page title over group headers, or a page title over
      section headings.
    </Rule>
    <div className="divide-y divide-separator-secondary">
      <Annotated role="text-heading-lg text-label">
        <div className="flex flex-col gap-1">
          <p className="text-heading-lg text-label">Page title</p>
          <p className="text-body-md text-label-secondary">
            One per view: the page, or the pane of a settings dialog
          </p>
        </div>
      </Annotated>
      <Annotated role="text-heading-md text-label">
        <div className="flex flex-col gap-1">
          <p className="text-heading-md text-label">Section heading</p>
          <p className="text-body-md text-label-secondary">
            A section with prose or controls under it; card and dialog titles
          </p>
        </div>
      </Annotated>
      <Annotated role="GroupHeader">
        <div className="flex flex-col gap-1">
          <GroupHeader title="Group header" />
          <p className="text-body-md text-label-secondary">
            Names the list, table, or card below it; can carry a description and
            an action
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
          className="flex justify-between border-b border-separator-secondary px-4 py-2 text-body-md last:border-b-0"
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
      A section heading (text-heading-md) sits over prose or controls. A view
      with headings always has a page title (text-heading-lg) above them, one
      per view.
    </Rule>
    <div className="flex max-w-xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
      <h1 className="text-heading-lg text-label">AI</h1>
      <div className="flex flex-col gap-2">
        <h2 className="text-heading-md text-label">R5V0 Go</h2>
        <p className="text-body-md text-label-secondary">
          R5V0 Go runs Readview's AI features for you, with no API key to set
          up. Sign in with GitHub or Google to get a free account.
        </p>
      </div>
      <hr className="border-separator-primary" />
      <div className="flex flex-col gap-2">
        <h2 className="text-heading-md text-label">Model</h2>
        <p className="text-body-md text-label-secondary">
          The model that writes walkthroughs and commit messages.
        </p>
      </div>
    </div>
  </div>
);

export const TitleOverGroupHeaders = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      A group header (GroupHeader) names the list, table or card below it and
      can carry an action. Text sits flush on the column edge; the card hangs
      8px past it, so its rows line up 8px in.
    </Rule>
    <div className="flex max-w-xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
      <h1 className="text-heading-lg text-label">Run 28d9620e</h1>
      <div className="flex flex-col gap-1">
        <GroupHeader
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
        <GroupHeader title="Details" />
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
      All three levels: page title, section headings, and group headers under
      each heading. A subtle button bleeds to the column edge so its label lines
      up with the text.
    </Rule>
    <div className="flex max-w-3xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
      <h1 className="text-heading-lg text-label">Workspace</h1>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-heading-md text-label">Members</h2>
          <p className="text-body-md text-label-secondary">
            Members can run agents and review their output. Admins also manage
            billing and connectors.
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <GroupHeader title="Active" />
          <SampleCard
            rows={[
              ["Chong Han Chua", "Admin"],
              ["Ada Lovelace", "Member"],
            ]}
          />
        </div>
        <div className="flex flex-col gap-1">
          <GroupHeader title="Pending invites" />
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
          <h2 className="text-heading-md text-label">Connectors</h2>
          <p className="text-body-md text-label-secondary">
            Services every agent in this workspace can reach.
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <GroupHeader title="Installed" />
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

export const TitleUnderBreadcrumb = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      A page that sits under another page shows its parents in a Breadcrumb
      above the title, 2px apart. The title is the page's own name only. An
      action lines up with the title.
    </Rule>
    <div className="flex max-w-xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
      <div className="flex items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <Breadcrumb>
            <BreadcrumbItem href="#/page-structure">All Runs</BreadcrumbItem>
            <BreadcrumbItem href="#/page-structure">
              Run 28d9620e
            </BreadcrumbItem>
          </Breadcrumb>
          <h1 className="type-page-title">Plan 2 of 3</h1>
        </div>
        <Button size="sm">Stop run</Button>
      </div>
      <div className="flex flex-col gap-1">
        <GroupHeader title="Steps" />
        <SampleCard
          rows={[
            ["Read the repository", "Done"],
            ["Draft the digest", "Running"],
          ]}
        />
      </div>
    </div>
  </div>
);
