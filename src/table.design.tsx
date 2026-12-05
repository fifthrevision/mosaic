import { Trash2 } from "lucide-react";
import { Example, Rule } from "../studio/DesignHelpers";
import { Card } from "./card";
import { IconButton } from "./icon-button";
import { Table, TableCell, TableHeader, TableRow } from "./table";

export const meta = {
  title: "Table",
  group: "Layout",
  description:
    "Rows of the same kind of thing, in columns. Use it to list records that share a set of fields, with or without a header.",
};

const SKILLS = [
  { name: "release-notes", by: "Chong Han Chua", added: "2d ago" },
  { name: "triage-inbox", by: "Ada Lovelace", added: "1w ago" },
  { name: "weekly-digest", by: "Grace Hopper", added: "3w ago" },
];

export const Basic = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      Columns are declared once on the table, as a grid template. One column
      stretches (1fr); the rest are fixed, or auto to fit their content. The
      table draws no surface of its own; put it in a Card for one.
    </Rule>
    <div className="rounded-xl bg-surface-canvas p-8">
      <Card>
        <Table columns="1fr 9rem 6rem">
          <TableHeader>
            <TableCell>Skill</TableCell>
            <TableCell>Uploaded by</TableCell>
            <TableCell>Added</TableCell>
          </TableHeader>
          {SKILLS.map((skill) => (
            <TableRow key={skill.name}>
              <TableCell className="truncate font-medium">
                {skill.name}
              </TableCell>
              <TableCell className="truncate text-label-secondary">
                {skill.by}
              </TableCell>
              <TableCell className="text-label-secondary">
                {skill.added}
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  </div>
);

const MODELS = [
  { name: "Claude Sonnet 4.6", turns: "1,204", tokens: "8.1M", cost: "$41.20" },
  { name: "Claude Haiku 4.5", turns: "9,876", tokens: "22.4M", cost: "$18.75" },
  { name: "Claude Opus 4.6", turns: "88", tokens: "1.2M", cost: "$36.02" },
];

export const Numbers = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      Numbers align to the end, header and cells alike, and use auto columns so
      the column is as wide as its longest value.
    </Rule>
    <div className="rounded-xl bg-surface-canvas p-8">
      <Card>
        <Table columns="1fr auto auto auto">
          <TableHeader>
            <TableCell>Model</TableCell>
            <TableCell align="end">Turns</TableCell>
            <TableCell align="end">Tokens</TableCell>
            <TableCell align="end">Cost (30d)</TableCell>
          </TableHeader>
          {MODELS.map((model) => (
            <TableRow key={model.name}>
              <TableCell className="truncate font-medium">
                {model.name}
              </TableCell>
              <TableCell align="end" className="tabular-nums">
                {model.turns}
              </TableCell>
              <TableCell align="end" className="tabular-nums">
                {model.tokens}
              </TableCell>
              <TableCell align="end" className="tabular-nums">
                {model.cost}
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  </div>
);

export const LinkRows = () => (
  <div className="flex max-w-2xl flex-col gap-4">
    <Rule>
      A row that opens its record is a link: pass render. The whole row is the
      target, so it holds no other controls.
    </Rule>
    <div className="rounded-xl bg-surface-canvas p-8">
      <Card>
        <Table columns="1fr 9rem 6rem">
          <TableHeader>
            <TableCell>Skill</TableCell>
            <TableCell>Uploaded by</TableCell>
            <TableCell>Added</TableCell>
          </TableHeader>
          {SKILLS.map((skill) => (
            <TableRow key={skill.name} render={<a href="#/table" />}>
              <TableCell className="truncate font-medium">
                {skill.name}
              </TableCell>
              <TableCell className="truncate text-label-secondary">
                {skill.by}
              </TableCell>
              <TableCell className="text-label-secondary">
                {skill.added}
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  </div>
);

export const Variants = () => (
  <div className="flex max-w-2xl flex-col gap-6 rounded-xl bg-surface-canvas p-8">
    <Example label="row action in a last auto column">
      <Card>
        <Table columns="1fr 9rem auto">
          <TableHeader>
            <TableCell>Skill</TableCell>
            <TableCell>Uploaded by</TableCell>
            <TableCell />
          </TableHeader>
          {SKILLS.map((skill) => (
            <TableRow key={skill.name}>
              <TableCell className="truncate font-medium">
                {skill.name}
              </TableCell>
              <TableCell className="truncate text-label-secondary">
                {skill.by}
              </TableCell>
              <TableCell>
                <IconButton
                  icon={Trash2}
                  variant="subtle"
                  size="sm"
                  aria-label={`Delete ${skill.name}`}
                />
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </Example>
    <Example label="no header">
      <Card>
        <Table columns="1fr auto">
          {SKILLS.map((skill) => (
            <TableRow key={skill.name}>
              <TableCell className="truncate font-medium">
                {skill.name}
              </TableCell>
              <TableCell className="text-label-secondary">
                {skill.added}
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </Example>
    <Example label="no card">
      <Table columns="1fr 9rem 6rem">
        <TableHeader>
          <TableCell>Skill</TableCell>
          <TableCell>Uploaded by</TableCell>
          <TableCell>Added</TableCell>
        </TableHeader>
        {SKILLS.map((skill) => (
          <TableRow key={skill.name}>
            <TableCell className="truncate font-medium">{skill.name}</TableCell>
            <TableCell className="truncate text-label-secondary">
              {skill.by}
            </TableCell>
            <TableCell className="text-label-secondary">
              {skill.added}
            </TableCell>
          </TableRow>
        ))}
      </Table>
    </Example>
    <Example label='rowSize="lg" (48px)'>
      <Card>
        <Table columns="1fr 9rem 6rem" rowSize="lg">
          <TableHeader>
            <TableCell>Skill</TableCell>
            <TableCell>Uploaded by</TableCell>
            <TableCell>Added</TableCell>
          </TableHeader>
          {SKILLS.slice(0, 2).map((skill) => (
            <TableRow key={skill.name}>
              <TableCell className="truncate font-medium">
                {skill.name}
              </TableCell>
              <TableCell className="truncate text-label-secondary">
                {skill.by}
              </TableCell>
              <TableCell className="text-label-secondary">
                {skill.added}
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </Example>
  </div>
);
