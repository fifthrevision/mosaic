---
name: mosaic
description: Use when writing or styling UI in an app that depends on @fifthrevision/mosaic, including text, colors, surfaces, spacing, focus, or choosing a component. Mosaic replaces Tailwind's type and radius scales and has its own color tokens, so stock Tailwind habits come out wrong.
---

# Mosaic

Rules for writing UI with Mosaic's tokens and components. The lint plugin
(`@fifthrevision/mosaic/eslint-plugin`) enforces the ones marked **(lint)**.

Read the other files in this folder when the task needs them:

- [components.md](components.md): every component and hook, its props, and
  which to pick. Check it before hand-building a control, overlay, or row;
  it probably exists.
- [tokens.md](tokens.md): the full color tokens (surfaces, states, controls,
  separators, shapes, palette), shadows, radius, focus, and utilities.
- [setup.md](setup.md): stylesheet import, root providers, modes, and the
  lint config.

## When Mosaic is missing something

If the UI needs a component, token, or utility that Mosaic doesn't have,
stop and raise it with the user before building around it. Say what's
missing, what you'd use it for, and the closest thing Mosaic does have.
The user decides whether to use that, or to add the missing piece to Mosaic
so every app gets it.

Don't fill the gap yourself in app code:

- No one-off components that duplicate or reskin a Mosaic one.
- No new colors, stock palette classes (`bg-gray-100`), arbitrary values
  (`bg-[#f5f5f5]`, `shadow-[…]`, `text-[13px]`), or local CSS variables
  standing in for a missing token.
- No restyling a Mosaic component from the outside to make it something
  else.

Composing is fine: laying out Mosaic components and tokens to build a
feature is the normal job. The line is inventing a new visual piece.

## Type

Mosaic doesn't use Tailwind's size scale. `text-sm`, `text-base`, `text-lg`
and friends generate no CSS here **(lint)**. Mosaic's body text is 14px,
which is Tailwind's `text-sm`, so habits carried over from stock Tailwind
come out one or two steps too small.

Type has two layers. The **ramp** is the sizes, named by category and
step. A **role** names a use, and is a ramp step plus a weight and a color.
Use the role when the text is one of the things below; otherwise take a
step from the ramp.

| Ramp step         | Size | Weight | Use                                        |
| ----------------- | ---- | ------ | ------------------------------------------ |
| `text-heading-lg` | 18px | 600    | Page titles                                |
| `text-heading-md` | 16px | medium | Headings in a page; stat values            |
| `text-body-lg`    | 16px | —      | Large input text                           |
| `text-body-md`    | 14px | —      | Default text                               |
| `text-body-sm`    | 13px | —      | Dense rows                                 |
| `text-body-xs`    | 12px | —      | Mosaic component internals only **(lint)** |

`md` is the step to reach for; the others go up and down from it.

| Role                     | Ramp step         | Adds                | Use                                    |
| ------------------------ | ----------------- | ------------------- | -------------------------------------- |
| `type-page-title`        | `text-heading-lg` | primary             | The one title of a page                |
| `type-section-heading`   | `text-heading-md` | primary             | Headings in a page; dialog titles      |
| `type-description`       | `text-body-md`    | secondary           | Under a section heading; in dialogs    |
| `type-name`              | `text-body-md`    | medium, primary     | Entity names, input values, row titles |
| `type-group-header`      | `text-body-sm`    | semibold, secondary | Names the card or list below it        |
| `type-detail`            | `text-body-sm`    | secondary           | A short fact beside or under a name: file size, menu subtitle |
| `type-field-label`             | `text-body-sm`    | medium, secondary   | Names a field or a value (`Label`)     |
| `type-nav-group-label`   | `text-body-sm`    | medium, tertiary    | Names a group of nav items in a sidebar |

A role sets its color; a `text-label-*` class beside it still overrides the
color.

- Nothing in an app goes below `text-body-sm`. Error messages and help text
  are sentences people need to read: use `text-body-md`.
- Weights are `font-regular` and `font-medium`. `GroupHeader` sets its
  own semibold. `text-heading-md` carries medium; `text-heading-lg` carries 600
  and Inter's Display cut, which needs the optical-size build (see
  [setup.md](setup.md)). An explicit `font-*` class still overrides the
  weight.
- Sizes are in `rem`, so browser zoom and the user's default font size scale
  the whole ramp. Don't write sizes in `px` **(lint)**.

### Line height

Every step has one line height, 1.5: the headings carry it and the rest
inherit it from `body`. Don't set
`leading-*` or a `text-body-md/5` modifier on individual elements **(lint)**.

### Reading surfaces

A surface made to be read at length (a generated review, an article, a
long document) takes `reading-area` on its container. The steps keep their
names and move up inside it. The line height of prose loosens to 1.6, and
the two headings tighten to 1.25 so a wrapped heading holds together:

| Ramp step         | Interface | Inside `reading-area` |
| ----------------- | --------- | --------------------- |
| `text-heading-lg` | 18px      | 24px                  |
| `text-heading-md` | 16px      | 20px                  |
| `text-body-md`    | 14px      | 16px                  |
| `text-body-sm`    | 13px      | 13px                  |

- Put it on the element that holds the prose, not the page. Controls and
  metadata beside the prose stay outside it.
- A region inside the prose that is interface, not reading (a card, a file
  list), takes `interface-area` to go back to the interface sizes.
- Cap the prose column near `max-w-[44rem]`; the larger text needs a
  shorter line.
- Menus, popovers, and tooltips opened from inside it render outside the
  scope and stay at interface size.

### Write the element, add the look

Use the native element that says what the text is, and put the role and
color on it as classes. The element carries the meaning (heading level,
paragraph vs. inline), the classes carry the look, and the two vary
independently:

```tsx
<h1 className="text-heading-lg text-label">Agents</h1>
<h2 className="text-heading-md text-label">Instructions</h2>
<p className="text-body-md text-label-secondary">
  Runs <span className="font-medium text-label">daily</span> at 9am.
</p>
```

Pick the heading level from the document outline, not from the size you
want: a small heading can still be an `h2`.

### Heading levels

A page uses at most three looks, and each one is a step away from the
next. Two adjacent levels never share a size.

| Level       | Look                                  | Use                                                    |
| ----------- | ------------------------------------- | ------------------------------------------------------ |
| Page title      | `type-page-title`      | One per view: the page, or the pane of a settings dialog |
| Section heading | `type-section-heading` | A section with prose or controls under it, its description in a `TextStack`; card and dialog titles |
| Group header    | `GroupHeader`          | Names the list, table, or card below it; optional description and action |

Most pages need two: a page title over group headers, or a page title over
section headings. The page title is what makes the steps read, so a view with
headings always has one above them.

### Alignment

Text sits flush on the column edge: page titles, headings, prose,
`GroupHeader` and `NavGroupLabel`. Anything with a box or a hover background hangs outside
the column by its padding, so its text lands 8px in from the text around
it. Mosaic builds the overhang in; app code doesn't write negative margins.

- `Card` hangs 8px each side; rows inside it take `px-4`.
- `NavItem` hangs 8px each side, so its label lines up with the
  `NavGroupLabel` above it.
- A `subtle` `Button` or `IconButton` at the start or end of a line of text
  takes `bleed`, which pulls it out by its own padding.
- Controls with chrome (inputs, selects, `default` and `primary` buttons)
  keep their box on the column edge.

The overhang needs room: the parent leaves at least 8px beyond the column
on each side (see `Card` in [components.md](components.md)).

### Form labels

`<label>` is the one element with a component. Use `Label` from
`@fifthrevision/mosaic/label`, which takes every `<label>` prop plus
`variant`: `field` (default, above an input), `inline` (body text beside a
checkbox, radio, or switch), or `hidden` (screen readers only) **(lint)**.

## Text color

| Token                    | Use                                                 |
| ------------------------ | --------------------------------------------------- |
| `text-label`             | Primary text: content, titles, values               |
| `text-label-secondary`   | Supporting text people read                         |
| `text-label-tertiary`    | `NavGroupLabel` sidebar labels; placeholders, rarely |
| `text-label-theme`       | Theme-tinted text: primary button labels, accents   |
| `text-label-link`        | Links (the saturated theme color)                   |
| `text-label-destructive` | Destructive actions and error text                  |
| `text-label-shimmer`     | The loading shimmer                                 |

Secondary vs. tertiary is the choice that goes wrong most:

- **Secondary** is every kind of supporting text: descriptions under a
  heading, help text under a field, metadata in a row, table headers,
  captions, numbers beside a value, timestamps.
- **Tertiary** is the color of sidebar group labels, which `NavGroupLabel` sets
  for you and pairs with medium. Beyond that it is for placeholders and
  empty states at most, and often not even those. It is never the color of
  a sentence or a value a person has to read.

Use secondary. Reach for tertiary only when the text's job is to be absent
until someone looks for it.

## Spacing

UI text carries no margins. The parent spaces its children with `gap`.
`TextStack` (`@fifthrevision/mosaic/text-stack`) is the stack for a heading
and its description. It puts 4px between a heading and what follows it, and
8px between paragraphs. It finds the heading by tag, so the heading has to be
a direct child:

```tsx
<TextStack>
  <h2 className="text-heading-md text-label">Notifications</h2>
  <p className="text-body-md text-label-secondary">
    Choose what we email you about.
  </p>
</TextStack>
```

A heading and its description are one item in a `gap` list: wrap them in a
`TextStack`. As separate items, the list's gap pushes the description as far
from its heading as from the controls below.

Inside `reading-area`, gaps come in four steps of the 16px body size. Pick
by how the two things relate, not by what they are:

| Gap             | Between                                                    |
| --------------- | ---------------------------------------------------------- |
| `gap-2` (8px)   | Parts of one heading: an eyebrow and its title             |
| `gap-4` (16px)  | A heading and its text; one paragraph and the next         |
| `gap-6` (24px)  | Prose and a block of another kind: a list of rows, a card  |
| `gap-8` (32px)  | One section of the document and the next                   |

A section with controls under its `TextStack` steps the gaps: `gap-6`
(24px) between the `TextStack` and the controls, `gap-4` (16px) between
controls. Equal gaps make the description read as one more row.

## Settings pages

Build settings pages from `SettingsGroup` and `SettingsRow`
(`@fifthrevision/mosaic/settings`), not hand-built rows in a `Card`:

```tsx
<h1 className="type-page-title">Appearance</h1>
<SettingsGroup title="Editor" description="Applies to every file.">
  <SettingsRow label="Theme" htmlFor="theme">
    <Select id="theme">…</Select>
  </SettingsRow>
  <SettingsRow
    label="Wrap long lines"
    description="Soft-wrap at the window edge."
    htmlFor="wrap"
  >
    <Switch id="wrap" />
  </SettingsRow>
</SettingsGroup>
```

- The page is a page title over groups, `gap-8` apart. Each group
  draws its own `GroupHeader`, with the description under the title and
  an optional `action` at the right, so the page needs no `h2` level.
- Give a group a title only when it says something the page title and the
  rows don't. A setting alone in its group, or a group the page title
  already names, goes without one.
- A list the user adds to starts with a `SettingsRow` holding its name,
  description and an "Add…" button. Its entries, or a line saying there are
  none yet, follow in the same card.
- Labels on the left, controls on the right, as on macOS and iOS. The
  row fixes field widths and the group caps its width at 720px; don't
  override either to fill a wider page.
- Write the label as the setting and the description as what it does.
  Longer labels and descriptions are fine: they fill the left side.
- Read-only details (an email, an ID) are rows with text as the value.

See [components.md](components.md#layout-and-feedback) for the props.

## Surfaces and states, in brief

Surfaces are layers: `bg-surface-shell` (app frame) → `bg-surface-canvas`
(page content, and windows like dialogs and popovers) → `bg-surface-card` →
`bg-surface-card-subdued` (a region inside a card). Pick the surface by
layer, not by shade. Details, plus the floating, panel, and elevated
surfaces, are in [tokens.md](tokens.md#surfaces).

- Icon boxes, inline code and code blocks fill with `bg-surface-inset` on any
  layer. See [tokens.md](tokens.md#surfaces).
- Strips tint, surfaces lift: rows, menu items, nav items, and subtle
  buttons hover with `bg-state-hover`; a clickable card uses
  `card-interactive` instead of a tint.
- Destinations lift, selections tint. Where you are (the current tab,
  segment, or nav place) is `bg-state-destination` with `control-shadow`;
  what you picked from a collection (a list or table row) is
  `bg-state-selected` with a `border-separator-selected` outline. See
  [tokens.md](tokens.md#states).
- Controls come in three families (button, input, toggle), each with its own
  surface and hover tokens. Use a family's tokens together; see
  [tokens.md](tokens.md#controls).
- Every custom interactive element gets `focus-visible:control-focus-ring`.
  Text fields show focus on their border instead.
- Use roles, never stock palette classes (`bg-white`, `text-gray-500`):
  those don't change with the mode.

## `cn()`

Merge class names with `cn` from `@fifthrevision/mosaic/cn`, not a bare
`twMerge`. Plain tailwind-merge reads the role names as colors and drops
them next to a text color: `twMerge("text-body-md text-label")` returns
`"text-label"`.
