import { Example, Rule } from "../studio/DesignHelpers";
import { Breadcrumb, BreadcrumbItem } from "./breadcrumb";
import { Button } from "./button";

export const meta = {
  title: "Breadcrumb",
  group: "Navigation",
  description:
    "The pages above the current one, as links. Use it over the title of a page that sits under another page.",
};

export const AbovePageTitle = () => (
  <div className="flex flex-col gap-4">
    <Rule>
      The breadcrumb holds the parents only. The page's own name is the title
      below it, which starts at the column edge like any other page title.
    </Rule>
    <div className="flex max-w-xl items-end justify-between gap-4 rounded-xl bg-surface-canvas p-8">
      <div className="flex min-w-0 flex-col gap-0.5">
        <Breadcrumb>
          <BreadcrumbItem href="#/breadcrumb">All Runs</BreadcrumbItem>
          <BreadcrumbItem href="#/breadcrumb">Run 28d9620e</BreadcrumbItem>
        </Breadcrumb>
        <h1 className="type-page-title">Plan 2 of 3</h1>
      </div>
      <Button size="sm">Stop run</Button>
    </div>
  </div>
);

export const Depth = () => (
  <div className="flex flex-col gap-4">
    <Example label="One parent">
      <Breadcrumb>
        <BreadcrumbItem href="#/breadcrumb">Connectors</BreadcrumbItem>
      </Breadcrumb>
    </Example>
    <Example label="Two parents">
      <Breadcrumb>
        <BreadcrumbItem href="#/breadcrumb">All Runs</BreadcrumbItem>
        <BreadcrumbItem href="#/breadcrumb">Run 28d9620e</BreadcrumbItem>
      </Breadcrumb>
    </Example>
  </div>
);

export const LongNames = () => (
  <Example label="Narrow column">
    <div className="w-72">
      <Breadcrumb>
        <BreadcrumbItem href="#/breadcrumb">Agents</BreadcrumbItem>
        <BreadcrumbItem href="#/breadcrumb">
          Weekly digest of repository changes across every team
        </BreadcrumbItem>
      </Breadcrumb>
    </div>
  </Example>
);
