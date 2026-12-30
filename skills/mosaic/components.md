# Mosaic components

Import paths are `@fifthrevision/mosaic/<path>`. Icons are Lucide
components passed as `icon={Trash2}`, not elements.

## Buttons

**`Button`** (`button`)

| Prop       | Values                                                  |
| ---------- | ------------------------------------------------------- |
| `variant`  | `default`, `primary`, `subtle`, `destructive`           |
| `size`     | `md` (32px, default), `sm` (24px)                       |
| `icon`     | Leading Lucide icon                                     |
| `dropdown` | Trailing chevron, for a `Menu` trigger                  |
| `loading`  | Swaps the icon for a spinner and disables               |
| `bleed`    | `start` / `end`: pulls a `subtle` button out by its padding |

- `primary` isn't a filled button. It's the same raised surface with a
  theme-colored label: use it for the action the view or dialog exists for.
- `subtle` has no chrome: toolbars, `GroupHeader` actions, low-emphasis
  actions.
- `destructive` for delete, remove, disconnect.
- `bleed` is for a `subtle` button at the start or end of a line of text
  ("Add member" under a list, a menu trigger at the end of a heading row):
  the button pulls out by its own padding so its icon or label sits on the
  text edge. Leave it off in toolbars, button groups, and `GroupHeader`
  actions, and on buttons with chrome: their box is what lines up.
- `title` shows a Mosaic `Tooltip`, not the native one. It works on a
  disabled or loading button too, so use it to say why a button is disabled.
- It doesn't set `type`, so inside a `<form>` it submits unless you pass
  `type="button"`.

**`IconButton`** (`icon-button`): icon-only button. `icon` (required),
`variant` `default` | `primary` | `subtle` | `destructive` (icon-only delete
or remove, like `Button`'s), `size` `md` | `sm`. Always pass `aria-label`;
add `title` for a hover tooltip. `tone="warning"` colors the icon
`shape-warning` for a clickable status mark ("something shifted, take a
look"). It's not `destructive`: that would mean the click destroys
something. `loading` swaps the icon for a spinner and disables, like
`Button`'s; it keeps the tone. `bleed` `start` | `end`, like `Button`'s.
`dropdown` adds a small trailing chevron for a `Menu` trigger whose items
are variants of the icon's action (a `Plus` that opens "New agent / New
workflow"); the button widens to 40px (`md`) or 32px (`sm`). A bare
`Ellipsis` "more" menu needs no chevron.

**`SplitButton`** / **`SplitIconButton`** (`split-button`): a button with a
menu of alternatives on an attached chevron. The main half runs the common
action. For a menu with no common action, use a `Button` with `dropdown` as
a `Menu` trigger.

| Prop           | Values                                                      |
| -------------- | ----------------------------------------------------------- |
| `menu`         | The menu's items: `MenuItem`, `MenuSeparator`, `MenuLabel`  |
| `variant`      | `default`, `primary`, `destructive`                         |
| `size`         | `md` (32px, default), `sm` (24px)                           |
| `icon`         | Lucide icon; required on `SplitIconButton`                  |
| `loading`      | Swaps the icon for a spinner and disables both halves       |
| `disabled`     | Disables both halves, unless `menuDisabled` says otherwise  |
| `menuDisabled` | Disables the chevron on its own; follows `disabled` if unset |
| `align`        | Menu alignment: `start`, `center`, `end` (default)          |
| `menuLabel`    | Accessible name for the chevron (default "More options")    |

- When a menu item still works while the main action can't run, pass both:
  a Commit button with no message, whose menu still offers "Amend last
  commit", is `disabled={!canCommit} menuDisabled={false}`.
- Other props go to the main half, so `SplitIconButton` needs `aria-label`.
  `title` is the native one here, not a Mosaic `Tooltip`.
- It doesn't set `type` on the main half, so inside a `<form>` it submits
  unless you pass `type="button"`.

**`IconToggle`** (`icon-toggle`): an icon-only on/off button for view state
that nothing else on screen shows (wrap lines, line numbers, show
whitespace). `icon`, `pressed`, `onPressedChange(boolean)`, `variant`
`default` | `subtle`, `size` `md` | `sm`; always pass `aria-label`. It sets
`aria-pressed`. On: the icon turns `shape-theme`; the default variant also
gets a `separator-toggle-selected` border and a fill, the subtle variant
keeps the hover tint as its fill, with no border. Keep its icon and label
fixed and name the thing ("Wrap lines"), not the action.

- A setting in a form or settings list is a `Switch`; picking one of several
  options is a `SegmentedControl`.

**Buttons that open a docked surface.** How loud the button's on-state is
depends on how long the surface stays open. Ask: will the user close it when
they finish what they're doing?

- No, it's a layout preference (sidebar, inspector) that stays open across
  tasks. It is layout chrome and should stay quiet: a subtle `IconButton`,
  not an `IconToggle`. Show the state in the glyph: the solid panel icon
  when open and the dashed one when closed (`PanelLeft` / `PanelLeftDashed`,
  `PanelRight` / `PanelRightDashed`). Keep the label fixed ("Sidebar (⌘B)")
  and pass `aria-pressed`. Don't use the chevron icons (`PanelLeftOpen` /
  `PanelLeftClose`); they're too busy.
- Yes, it's a task surface (edit colors, filters, find), opened for a job
  and closed after, like a docked popover. Use an `IconToggle`, so the held
  state is obvious and the way back out is easy to find.

**Confirmation** (`confirmation`, on `Button` and `IconButton`): says an
action whose result isn't visible worked, or didn't: copied, sent, saved,
connected, up to date. It takes `{ icon?, title }`, or `undefined` while
idle. While set, a tooltip with `title` is held open and announced to screen
readers. `icon` replaces the button's own icon; a `Button` with no `icon`
shows the tooltip only, so its label never moves. Leave `icon` out to keep
the button's glyph.

```tsx
<Button
  icon={Plug}
  loading={testing}
  confirmation={result}
  onClick={testConnection}
>
  Test connection
</Button>
// result: { icon: Check, title: "Connected" }
//      or { icon: X, title: "Couldn't reach the server" }, then undefined after 2s
```

- The caller owns the timing: set it, then clear it after about 2s. Mosaic
  doesn't clear it for you.
- It needs `TooltipProvider` at the root (see [setup.md](setup.md)), which
  also hosts the screen-reader announcement.
- Skip it when the result is visible (a star fills, a row disappears, the
  new item appears). Use it next to `loading`: `loading` while the action
  runs, `confirmation` once it finishes.
- The button's `title` is the resting tooltip; `confirmation.title`
  replaces it while set, as `confirmation.icon` replaces `icon`.
  `tooltipOpen` holds the `title` tooltip open for other cases.

**Copy buttons**: `useCopyToClipboard` (see [Hooks](#hooks)) with
`confirmation`. Stop propagation so a copy inside a clickable row doesn't
open the row.

```tsx
const { copied, copy } = useCopyToClipboard();
<IconButton
  icon={Copy}
  title="Copy"
  aria-label="Copy run ID"
  confirmation={copied ? { icon: Check, title: "Copied" } : undefined}
  onClick={(event) => {
    event.stopPropagation();
    void copy(runId);
  }}
/>;
```

### Entity

A clickable object: a commit, an issue, a status, a person. A Button is a
verb ("Save"); an Entity is a noun, showing what the thing is. Clicking
opens it (`href`, rendered as a link) or changes it (`onClick`, or as a
`Menu` trigger for picking a value). Styled like a subtle Button, but
left-aligned, with any element in `leading`.

```tsx
<Entity
  leading={<span className="font-mono text-label-secondary">{commit.shortHash}</span>}
  onClick={() => openCommit(commit.sha)}
>
  {commit.subject}
</Entity>
<Entity href={issue.url} leading={<CircleCheck size={16} />} secondary="#56">
  {issue.title}
</Entity>
```

- `leading` brings its own size: 16px at md, 14px at sm, matching Button's
  icons.
- `secondary` is muted text after the title; both truncate together.
- Rows you choose from inside a list (with a selected state) are a
  `NavItem` with `variant="selection"`, not Entities. An Entity points at something elsewhere.
- Wrap it per object in the app (`CommitEntity`, `UserEntity`); Mosaic only
  ships the container.

## Form controls

Pair each with a `Label` (`htmlFor`), stacked with `gap`.

| Component          | Path                | Key props / notes                                                                 |
| ------------------ | ------------------- | --------------------------------------------------------------------------------- |
| `Input`            | `input`             | Native `<input>` props, plus `icon` for a leading icon. Full width                |
| `NumberInput`      | `number-input`      | `value: number \| null`, `onChange(value)`, `min`, `max`, `step`. See below       |
| `Textarea`         | `textarea`          | Native `<textarea>` props. Not resizable; set `rows`                              |
| `Select`           | `select`            | Native `<select>` with `<option>` children                                        |
| `Combobox`         | `combobox`          | `options` `{ value, label, description?, disabled? }[]`, `value`, `onValueChange`, `loading`, `id` (for `Label htmlFor`) |
| `TagsInput`        | `tags-input`        | `value: string[]`, `onChange(tags)`, `validate`, `separators`. See below          |
| `EmailInput`       | `email-input`       | `TagsInput` for addresses: `value: string[]`, `onChange(emails)`. See below       |
| `Checkbox`         | `checkbox`          | `checked` (`true` / `false` / `"indeterminate"`), `onCheckedChange(boolean)`      |
| `Radio`            | `radio`             | Native `<input type="radio">`; group by `name`, listen with `onChange`            |
| `Switch`           | `switch`            | `checked`, `onCheckedChange(boolean)`                                             |
| `SegmentedControl` | `segmented-control` | `options` `{ value, label, icon? }[]`, `value`, `onChange(value)`, `aria-label`. An option with `icon` shows it alone, `label` as its tooltip |
| `FilePicker`       | `file-picker`       | Click-or-drop zone. `files`, `onAddFiles(File[])`, `onRemove(id)`, `accept`, `id` (for `Label htmlFor`) |
| `Attachment`       | `attachment`        | One file: `filename`, `sizeText`, `state` (`ready` / `loading` / `error`), `href`, `onRemove` |
| `ChatInput`        | `chat-input`        | Message composer. See below                                                       |

Picking one-of-many:

| Situation                                        | Use                |
| ------------------------------------------------ | ------------------ |
| 2–4 short options, all visible, switches a view  | `SegmentedControl` |
| A few options in a form, each needing a label    | `Radio`            |
| A fixed list in a form                           | `Select`           |
| A long or searchable list                        | `Combobox`         |
| Actions, not a value                             | `Menu`             |

Gotchas:

- `Checkbox` and `Switch` are buttons: they take `onCheckedChange`, not
  `onChange`, and post to a form only through `name` (a hidden input is
  added while checked). `SegmentedControl`'s `onChange` gets the value, not
  an event.
- `NumberInput` calls `onChange` with each number in range as it is typed
  or stepped to, so it can save on change. On leaving the field, a number
  out of range becomes the nearest limit and an empty field reports `null`;
  restore a default there if the setting has one. Where the numbers typed on
  the way must not take effect, such as the 1 of 180 for a delay, use
  `onCommit`: it reports the number once the field is left, on Enter, or when
  a stepper is let go.
- `TagsInput` holds free-text values as Chips. It commits on Enter, Tab,
  blur, paste, and any character in `separators` (default `[","]`, so a
  tag can contain spaces). Duplicates are dropped. `validate(tag)` returns
  the reason a tag is invalid, or `undefined`; an invalid tag shows in red
  with the reason as its tooltip but stays in `value`, so run `validate`
  again before submitting. For picking from a fixed list, use `Combobox`.
- `EmailInput` is a `TagsInput` that also commits on semicolon and space.
  Invalid addresses show in red but stay in `value`; check them with the
  exported `isValidEmail` before submitting.
- `FilePicker` and `Attachment` hold no files. You own the list and its
  `state`; they render it.
- `ChatInput`: `value`, `onChange(text)`, `onSubmit`; Enter sends,
  Shift+Enter breaks a line. `isStreaming` + `onStop` show a stop button;
  `steerable` allows sending while streaming. `attachments` (`items`, `onAdd`,
  `onRemove`) adds an attach button, and send waits until every item is
  `ready`. `leading` adds controls to the toolbar's left side, beside attach.

## Overlays

| Need                                        | Use                       |
| ------------------------------------------- | ------------------------- |
| Yes/no before an action, or a one-off notice | `useConfirm` / `useAlert` |
| A task with its own form or content         | `Dialog`                  |
| A list of actions from a trigger            | `Menu`                    |
| A searchable list opened by a shortcut      | `CommandMenu`             |
| A searchable list from a trigger            | `SearchMenu`              |
| A small anchored panel with controls        | `Popover`                 |
| A hint on hover                             | `Tooltip` (or `title`)    |
| Transient feedback after something happens  | `toast`                   |

**`Dialog`** (`dialog`) is controlled only: `open` and `onOpenChange` are
required. `size` is `small` (confirms, single fields) | `medium` (default,
forms) | `large` (multi-column settings) | `xlarge` (settings with sidebar
navigation; capped at 80vw × 80vh). `onClosed` fires after the close
animation, the place to reset form state. Build it from its parts:

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <Dialog.Header>
    <Dialog.Title>Rename agent</Dialog.Title>
    <Dialog.Description>Shown in the sidebar.</Dialog.Description>
  </Dialog.Header>
  <Dialog.Body>{/* fields */}</Dialog.Body>
  <Dialog.Actions>
    <Button variant="primary">Save</Button>
    <Dialog.Actions.Secondary>
      <Button variant="destructive">Delete</Button>
    </Dialog.Actions.Secondary>
  </Dialog.Actions>
</Dialog>
```

- `Dialog.Title` is required for accessibility. If the description would be
  redundant, keep it with `visuallyHidden`.
- A field label is never the first thing under the title: a small grey
  label can't hold the top of the dialog. When the body starts with a
  field, either show the description or start the body with a paragraph
  (`text-body-md text-label-secondary`) above the first label. A
  `visuallyHidden` description counts as no description here.
- A dialog with sidebar navigation, such as settings, shows a page in each
  pane. Its title is a page title: `<Dialog.Title className="text-heading-lg">`,
  with the pane's sections under `text-heading-md` headings.
- Always put everything between the header and actions in `Dialog.Body`,
  even short content. It scrolls with edge fades while the header, close
  button, and actions stay in view. Without it, tall content scrolls the
  whole dialog and the title and actions scroll away. Its `className` lands
  on the inner content, so layout classes (`flex flex-col gap-4`, `grid`) go
  there.
- `Dialog.Actions` is `flex-row-reverse`: the first child sits rightmost, so
  the primary action goes first. `Dialog.Actions.Secondary` pins its
  buttons to the left.
- A field label never leads the body. Show the `Dialog.Description`, or
  start the body with a paragraph, so a form's first label has text above it.
- `dismissible={false}` is for when nothing can go on until a choice is made:
  there is no close button, Escape and overlay clicks do nothing, and
  `onOpenChange` is not passed. Give it an action for every way out.
- The close button, overlay click, and Escape all dismiss, so no Cancel
  button is needed. `DialogClose` makes another button close it: pass the
  button as `render`, with its label inside the element
  (`<DialogClose render={<Button variant="primary">Start run</Button>} />`).
- On open, focus goes to the first tabbable element, usually the close
  button. To focus something else, pass `initialFocus` a ref to it, not
  `autoFocus` on the child (the dialog places focus itself, so `autoFocus`
  can be lost, for example when the dialog opens from a `MenuItem`).
  `initialFocus` also takes `false` (focus nothing), or a function
  `(openType) => element | boolean`. On close, focus returns to the element
  that had it before the dialog opened.

  ```tsx
  <Dialog open={open} onOpenChange={setOpen} initialFocus={textareaRef}>
  ```

**`useConfirm` / `useAlert`** (`confirm-dialog`) need `ConfirmProvider`.
Don't build a `Dialog` for a confirmation:

```tsx
const confirm = useConfirm();
const ok = await confirm({
  title: `Delete ${agent.name}?`,
  description: "This cannot be undone.",
  confirm: { label: "Delete", icon: Trash2 },
  destructive: true,
});
if (!ok) return;
```

`useAlert()` takes `{ title, description, dismiss }` and resolves when
dismissed; use it for a statement with nothing to decide. Description
newlines are kept. Opening a second dialog resolves the first as `false`.

**`Menu`** (`menu`): `<Menu trigger={…} align>`, `align` defaulting to
`"end"`. The trigger is a single element (not a fragment or text) that
accepts a ref and props (`Button`, `IconButton`, a native `<button>`); the
menu renders it as its trigger and adds its own props and handlers. To
disable the trigger, pass `disabled` to `Menu`. Children:

- `MenuItem`: `icon` (required), `onSelect`, `disabled`,
  `variant="destructive"`. Put destructive items last, after a
  `MenuSeparator`.
- `MenuLabel`: group heading. `MenuSeparator`: divider.
- `SubMenu`: `icon`, `label`, children items.
- `MenuRadioItem`: `active`, `onSelect`. A check marks the active one; for
  choosing a value from a menu.

Menu icons take `UIIcon` (`/ui-icon`): a Lucide icon or an `SVGIcon`-based
component.

**`CommandMenu`** (`command-menu`): a search field over a list, floating at
the top of the window with no backdrop. It has no trigger: the app opens it
from a shortcut through `open` and `onOpenChange`. `label` names it for
screen readers. The caller owns the search text and the rows: `search` and
`onSearchChange` hold the text, and the children are the rows already
filtered for it (`rankBySearch` from `search-menu` sorts by fuzzy match).
`values` lists the `value` of every rendered row, in render order. The
highlight keeps its position, not its row: typing moves it to the first row,
and when the rows change without typing (polled or streamed results that
prepend or reorder rows) it stays at the same index, which can now be a
different row. `onHighlightChange` reports the highlighted row's `value`.
`onClosed` runs once the menu has closed and focus has returned, so a row
that starts something taking focus (a find bar, another dialog) should defer
it to `onClosed` rather than doing it in `onSelect`.

```tsx
const [search, setSearch] = useState("");
const visible = rankBySearch(files, search, (file) => file.title);

<CommandMenu
  open={open}
  onOpenChange={setOpen}
  label="Go to file"
  search={search}
  onSearchChange={setSearch}
  values={visible.map((file) => file.path)}
>
  {visible.length === 0 ? (
    <CommandMenuMessage>No matches</CommandMenuMessage>
  ) : (
    visible.map((file) => (
      <CommandMenuItem
        key={file.path}
        value={file.path}
        title={file.title}
        onSelect={() => openFile(file.path)}
      />
    ))
  )}
</CommandMenu>;
```

- Set `search` when you open the menu: `""` for a fresh search, or a prefix
  that picks a mode, such as `">"` for commands. The caret lands after it.
- A row missing from `values`, or listed out of order, gets the wrong
  highlight with no error. Build `values` from the same array you render.
  With only a `CommandMenuMessage` showing, pass `[]`.
- Disabled rows can take the keyboard highlight; Enter on one does nothing.

- `CommandMenuItem`: `value`, `onSelect` (selecting closes the menu),
  `disabled`, and the row's parts, all but `title` optional: `icon`
  (`UIIcon`), `title`, `subtitle` (a second line), `detail` (trailing
  secondary text, such as a path), `shortcut` (keys for `Shortcut`). Pass
  only the parts the row has; one or two lines follows from `subtitle`.
- `CommandMenuMessage`: loading, empty, and error lines in place of rows.

**`SearchMenu`** (`search-menu`): the same search-over-rows pattern as
`CommandMenu`, as a dropdown from a trigger. `Combobox` is built on it; use
`SearchMenu` directly when the rows aren't a value to pick (jump to a
symbol, insert a variable). `trigger` is a single element that accepts a ref
and props, as for `Menu`. It is controlled: `open`, `onOpenChange`, and
`search`, `onSearchChange`, `values` as on `CommandMenu`, with the same
rule that `values` lists every rendered row in order. `placeholder`,
`onHighlightChange`, `align` (`start` default, `center`, `end`), and
`className` for its width (`w-80`). Reset the search when it opens:

```tsx
<SearchMenu
  trigger={<Button icon={Braces} variant="subtle" dropdown>Symbols</Button>}
  open={open}
  onOpenChange={(isOpen) => {
    if (isOpen) setSearch("");
    setOpen(isOpen);
  }}
  search={search}
  onSearchChange={setSearch}
  values={visible.map((symbol) => symbol.name)}
>
  {visible.map((symbol) => (
    <SearchMenuItem
      key={symbol.name}
      value={symbol.name}
      onSelect={() => jumpTo(symbol)}
    >
      {symbol.name}
    </SearchMenuItem>
  ))}
</SearchMenu>
```

- `SearchMenuItem`: `value`, `onSelect` (selecting closes the menu),
  `disabled`, and the row's content as children.
- `SearchMenuMessage`: loading, empty, and error lines in place of rows.
- `rankBySearch(items, search, (item) => text)` returns the items that match,
  best first, or all of them in order for an empty search.

**`Shortcut`** (`shortcut`): `keys` (`["⌘", "K"]`), one keycap each. The app
passes the glyphs for its platform.

**`Popover`** (`popover`): `Popover` (`open`, `onOpenChange`, or
uncontrolled), `PopoverTrigger`, `PopoverContent`. `PopoverTrigger` takes
the button as `render`, with its label inside the element:
`<PopoverTrigger render={<Button dropdown>Filters</Button>} />`.
`PopoverContent` places itself with `side`, `align`, `sideOffset` (default
4), `alignOffset`, and `collisionPadding` (default 8); its other props, such
as `initialFocus`, go to the popup. The content is a small window (canvas
surface, `dialog-shadow`) with a border and radius but no width or padding:
add them (`className="w-64 p-3"`). It caps its height to the space
available and scrolls. A list of choices is a `Menu` or `Combobox`, not a
`Popover`.

**`Tooltip`** (`tooltip`): `<Tooltip content side align>` wrapping one
trigger element, a single element (not a fragment or text) that accepts a
ref and props. While open, its content is the trigger's accessible
description, unless it is the same string as the trigger's `aria-label`. A
disabled element fires no hover events: wrap it in a `<span tabIndex={0}>`
as the trigger and give the element `pointer-events-none`. On `Button` and `IconButton`, use `title` instead;
they do this for you.

**`toast`** (`toaster`): `toast.success(…)`, `toast.error(…)`, `toast(…)`.
Each takes a title and optional `{ description, duration, position }`;
nothing else from Sonner's `toast` is supported.
Import it from `@fifthrevision/mosaic/toaster`, not `sonner`. For a
message that should stay on the page, use `Alert`.

## Status, chips, and badges

| Need                                                                  | Use      |
| --------------------------------------------------------------------- | -------- |
| The current state of a thing (Enabled, Running, Failed)               | `Status` |
| A state the view is in that the reader can leave (review copy, filter) | `Chip`   |
| A product annotation beside a name (Beta, New)                        | `Badge`  |

**`Status`** (`status`): an indicator followed by a label (the children).

| Prop        | Values                                                                  |
| ----------- | ----------------------------------------------------------------------- |
| `tone`      | `neutral` (default), `theme`, `constructive`, `warning`, `destructive` |
| `indicator` | `"dot"` (default), `"spinner"`, or a Lucide icon                        |
| `size`      | `md` (body, medium, `text-label`; default), `sm` (subhead, secondary)   |
| `padded`    | Button height and padding for the size, to line up beside buttons      |

- Mosaic doesn't know your states. Map each one to a tone, an indicator,
  and a label in app code, in one place:
  `completed → { tone: "constructive", indicator: CircleCheck }`.
- Prefer icons when there are several outcomes, so they differ by shape and
  not only by color. Use `"spinner"` with `tone="theme"` for in progress.
- Tones follow the shape colors: `constructive` is healthy status,
  `warning` is "something changed, take a look", `theme` is in progress.
- Inline (the default) sits in a title row, a list row, or a line of text.
  Beside buttons in a header, pass `padded` with the buttons' `size`.
- Don't show state with a disabled button ("✓ Enabled"). That reads as an
  action you can't take. Show a `Status`, and put the actions in a `Menu`.
- A setting the user can flip is a `Switch`, not a `Status`.

**`Badge`** (`badge`): a small outlined label beside a name. `tone`
`neutral` (default) | `theme` | `ruby` | `mandarin` | `yellow` | `lime` |
`emerald` | `blue` | `teal` | `indigo` | `purple` | `magenta`. The product
picks the words from a short fixed set ("Beta", "New", "Deprecated"); it
isn't clickable and doesn't hold user data or state. State is a `Status`.

**`Chip`** (`chip`): a 24px marker for a state the view is in. The label
(the children) can hold user data: a date, a commit, a filter value.

| Prop       | Values                                                       |
| ---------- | ------------------------------------------------------------ |
| `tone`     | `neutral` (default), `warning`, `destructive`                |
| `icon`     | Optional leading Lucide icon                                 |
| `onRemove` | Puts a × at the trailing edge; removing it leaves the state  |

- The chip itself does nothing when clicked; the × is its only control.
  It isn't a toggle: for a row of options to switch on and off, use
  `SegmentedControl` or `IconToggle`.
- One size. In a row of 32px controls it sits centered, smaller than the
  buttons around it, so it doesn't read as one of them.
- A file is an `Attachment`, not a Chip: files are first-class objects
  with a size, an upload state, and a link.
- Map each state to a tone and icon in app code, in one place, like
  `Status`. `warning` is "this isn't what you'd normally see".
  `destructive` marks an entry that's wrong, like an invalid tag in
  `TagsInput` (which renders its values as Chips).

## Layout and feedback

| Component           | Path                 | Use                                                                         |
| ------------------- | -------------------- | --------------------------------------------------------------------------- |
| `Disclosure`        | `disclosure`         | A row that opens to show more under it; it draws no surface, so stack them in a `Card` for one: `Disclosure` (`open` / `defaultOpen` / `onOpenChange`) wraps a `DisclosureTrigger` (the row: a chevron, then your content in a line) and a `DisclosurePanel` |
| `Table`             | `table`              | Records in columns; it draws no surface, so wrap it in a `Card` for one: `Table` takes `columns` (a grid template such as `"1fr 9rem auto"`) and `rowSize` `md` (40px, default) / `lg` (48px); inside it an optional `TableHeader` and `TableRow`s of `TableCell`s. `TableCell` takes `align="end"` for numbers; `TableRow` takes `render` your router link when the row opens its record |
| `TextStack`         | `text-stack`         | Heading plus description (see [SKILL.md](SKILL.md#spacing))                          |
| `Card`              | `card`               | Bordered container for a list, table, or panel in a page's text column; `render` a link or button to make it clickable |
| `GroupHeader`       | `group-header`       | Names the list or card below it: `title`, optional `description` and `action`; collapsible with `open` / `onOpenChange` |
| `SettingsGroup`     | `settings`           | A group of settings: rows in a `Card`, with optional `title` (and with it `description` and `action`) and `footer`. See below |
| `SettingsRow`       | `settings`           | One setting: `label`, `description`, `htmlFor`, `layout` `inline` / `stacked`, control or value as children |
| `Breadcrumb`        | `breadcrumb`         | The parents of a page, as links, over its title: `Breadcrumb` wraps `BreadcrumbItem`s, each with `href` or `render` your router link. The page's own name is the title below, not an item |
| `NavEmptyState`     | `nav-empty-state`    | The line under a `NavGroupLabel` whose group has no items yet; `size` `md` / `sm` matches the `NavItem` rows it stands in for |
| `NavGroupLabel`     | `nav-group-label`    | Names a group of `NavItem`s in a sidebar: `title`, optional `action` (`actionVisibility="hover"` shows it only on hover or focus); collapsible with `open` / `onOpenChange` |
| `NavItem`           | `nav-item`           | Sidebar row: `href`, `active`, optional `icon`, `variant` `default` / `selection`, `size` `md` (32px, default) / `sm` (24px); `render` your router link |
| `Tabs`              | `tabs`               | In-page tabs. See below                                                     |
| `Alert`             | `alert`              | Inline message: `variant` `info` (default) / `success` / `error`, `onDismiss` |
| `Progress`          | `progress`           | A fill on a track: `value` 0–1, width from `className`. Give it `aria-label`, or `aria-hidden` when the value is already shown as text |
| `EmptyState`        | `empty-state`        | "Nothing here" text: `variant` `card` (default) / `plain`                   |
| `StaticBackdrop`    | `static-backdrop`    | Television static behind an empty area; flickers only while the pointer moves over its parent |
| `FadingScrollArea`  | `fading-scroll-area` | Scroll region with edge fades, optional sticky `footer`; `fade="mask"` on translucent backgrounds |
| `TruncatedText`     | `truncated-text`     | Clamp to `maxHeight` (px) with a bottom fade                                |
| `Avatar`            | `avatar`             | `src`, `name` (initials when there's no `src` or it fails to load, in a hue derived from the name), `size` `xs` (18px) / `sm` / `md` / `lg`, `shape` `circle` (default; a person) / `square` (a workspace) |
| `WorkspaceControl`  | `workspace-control`  | Sidebar workspace switcher; use as a `Menu` trigger                         |

- `Card` hangs 8px past the text column on each side, so content padded
  `px-4` inside it lines up 8px in from the text around it. It has no
  padding of its own: rows bring `px-4`, a panel takes `p-4`. Don't give it
  a width (`w-full`, `w-96`): with a fixed width the overhang becomes an
  8px shift. Its parent needs at least 8px of room on each side; a
  `FadingScrollArea` clips anything past its edge, so pad the content
  inside it by at least `px-2`. `Dialog.Body` already leaves room. Tiles
  in a grid (a card per agent, say) aren't `Card`s: the overhang would only
  show at the ends of each row.
  - With `render` the card is your link or button, and gets the clickable
    treatment: the border and shadow lift on hover, and it takes the focus
    ring. `<Card render={<Link to="/runs" />} className="p-4">…</Card>`:
    the content stays the card's children and classes go on the `Card`, not
    the rendered element (the element's own `className` is appended
    without resolving conflicts). The element has to spread unknown props
    and forward its ref. A `button` only stretches to the card's width
    inside a flex or grid parent.
- `GroupHeader` renders a 13px semibold secondary `h3`, quieter than the
  content it names. It isn't a page or card title. It has no inset: its text
  sits on the column edge, with the page text, and the `Card` below hangs
  outside it. Put the card 4px under it (`gap-1`).
  - `description` goes 2px under the title in 13px secondary; the header
    then keeps 12px between the description and the card.
  - `action` sits at the right, on the title's baseline, or on the last
    line of the description when there is one.
  - In a sidebar use `NavGroupLabel` instead: the 13px medium tertiary label over
    `NavItem`s, with the same `action` and collapsing props.
  - With `open` and `onOpenChange` the title becomes a button with a filled
    triangle after it (a trailing chevron means a dropdown). The header only
    reports the toggle, so render the group's content yourself when `open`
    is true. Use it for any collapsible group instead of hand-building a
    chevron row.
- `SettingsGroup` and `SettingsRow` lay out label and control side by
  side. They don't decide when a value is saved: a control can save on
  change, a row can hold a Save button, or groups can sit in a `<form>`.
  - The group's `title`, `description` and `action` go to a `GroupHeader`
    above the card. Without a `title` there is no header, so the other two
    need one.
  - `action` sits at the right of the header, for one action on the whole
    group. To add to a list, put the button in the list's first row
    instead: a `SettingsRow` with the list's name and an "Add…" `Button`
    with a `Plus` icon, which opens a `Dialog`.
  - `footer` is a line of text under the card, about the group as a whole.
    What concerns one setting is that row's `description`.
  - The group caps itself at 720px, so the gap between a label and
    its control never opens up. Don't widen it; put groups in a column
    of their own and let them be narrower than the page if they have to.
  - `inline` (default) puts the label and description on the left and the
    control on the right. In an inline row, text inputs and selects are
    240px and number inputs 96px, whatever width you give them, so fields
    in a card share one left edge. Switches and segmented controls keep
    their own size. Anything that needs width (a textarea, a list) is
    `stacked`: the control goes below the label at full width.
  - Pass the control's id as `htmlFor`. When the child is that control
    (its `id` matches), the row also sets its `aria-describedby` to the
    description. A wrapper around the control breaks the match, so pass
    the control itself. Leave `htmlFor` out for a control with its own
    `aria-label` (`SegmentedControl`) or a read-only value.
  - Text as children is a read-only value and renders secondary. Put a
    copy `IconButton` (`subtle`, `sm`) after an ID people paste elsewhere.
- `NavItem` is a link: it renders an `<a>` and takes `href`. With a
  router, pass its link as `render`, with no children of its own:
  `<NavItem icon={Bot} render={<Link to="/agents" />}>Agents</NavItem>`.
  Children on the element replace the icon and label. The element has to
  pass through `className` and `aria-current` and forward its ref; classes
  go on the `NavItem`. A sidebar action that goes nowhere, a toggle say, is
  `render={<button type="button" />}`. `active` comes
  from your router. `icon` takes any SVG icon component, Lucide or not. `default`
  is a destination, a place in the app: it lifts the active row to a lighter
  surface. `selection` is one item picked from a list of the same kind (an
  agent, a document): it tints and outlines the active row with the theme instead. The
  rule is in [tokens.md](tokens.md#states). Rows hang
  8px past the sidebar column on each side, so the label lines up with a
  `NavGroupLabel` above them; the sidebar needs at least 8px of padding
  beyond its column (`px-4` works). In a horizontal bar give them `mx-0`.
- `EmptyState` puts its children in a `<p>`: pass text, not blocks. Use
  `plain` inside a container that already has a card border. The default
  `card` is a `Card`, so it overhangs like the list it stands in for; don't
  give it a width.
- `StaticBackdrop` goes first inside the container it fills, and that
  container needs `relative isolate overflow-hidden` (`Card` already clips,
  so add `relative isolate`). It draws no surface of its own. `className`
  changes the strength (`opacity-15`).
- `FadingScrollArea` needs a bounded height (`min-h-0 flex-1` in a flex
  column, or `max-h-*`). `fadeClassName` is a **`bg-*`** class matching
  what's behind it (default `bg-surface-card`). Padding goes on children.
  `pinToBottom` follows new content when the user is already at the bottom.
- `TruncatedText`'s `fadeClassName` is a **`from-*`** gradient color
  matching what's behind it (`from-surface-card`). Not the same convention
  as `FadingScrollArea`.

**`Tabs`** wraps Base UI: `Tabs` (`value` / `defaultValue` / `onValueChange`),
`TabsList`, `TabsTrigger` (`value`, `icon`, `size` `md` | `sm`, `onClose`
adds a close button), `TabsPanel` (`value`). A click, or Enter or Space on the
focused tab, selects it; arrow keys only move focus along the row. Tabs cap at 240px (override with `className`); a label that
doesn't fit fades out, and scrolls to show the rest on hover or focus (a
tooltip instead, under reduced motion). A tab that goes to
another page takes `render` your router link
(`<TabsTrigger value="runs" render={<Link to="runs" />}>`): set `Tabs`'
`value` from the route, and leave out the panels.

```tsx
import {
  TabLabel,
  tabClassName,
  tabIconClassName,
} from "@fifthrevision/mosaic/tabs";

<NavLink to={to} className={({ isActive }) => tabClassName(isActive)}>
  {({ isActive }) => (
    <>
      <Icon size={16} className={tabIconClassName(isActive)} />
      <TabLabel>{label}</TabLabel>
    </>
  )}
</NavLink>;
```

## Content

- **`Time`** (`time`): `value` (`Date`, ISO string, or `null`), `format`
  `relative` (default) / `local` / `utc`, `fallback` (default "—", also
  shown for an invalid date). A relative time more than `relativeWithinDays`
  away (default 364, 52 weeks) shows as a date, "Apr 30, 2026". Use it
  instead of formatting dates yourself; it's hydration-safe (relative time
  renders empty on the server). Relative text keeps itself current: it
  updates when its wording would change and when the page becomes visible
  again. `formatUtc(date)` is exported for strings.
- **`Markdown`** (`markdown`): `text` rendered as GFM with Mosaic styles.
  Read-only.
- **`MarkdownEditor`** (`markdown-editor`): CodeMirror. `value`,
  `onChange`, `placeholder`; autocomplete for `variables` and
  `magicVariables` (`{{`), `repos` and `files` (`@`); `reservedVariables`
  marks those `{{names}}` as errors. `autoFocus` focuses it on mount (off by
  default; turn it on in dialogs). A ref exposes `insertText(text)`. It
  fills its container and has no chrome: wrap it in an input well (see
  [tokens.md](tokens.md#controls)). Add `cm-centered-content` to center the text in a
  40rem column.
- **`SVGIcon`** (`svg-icon`): renders a raw SVG string at `size`. The SVG
  should use `width="100%" height="100%"` and `currentColor`, so color comes
  from a `text-*` class.

## Hooks

**`useCopyToClipboard`** (`use-copy-to-clipboard`): returns
`{ copied, copy }`. `copy(value)` writes to the clipboard and resolves
`true`, or `false` if the browser refused; `copied` stays `true` for 2s after
a copy. On a `Button` or `IconButton`, feed `copied` into `confirmation`
(see [Copy buttons](#buttons)). Elsewhere (a link, a menu item), confirm
without changing the element's size: swap an icon, don't swap the label.

- One hook per element: two sharing one `copied` both confirm.
