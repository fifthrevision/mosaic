import { Braces } from "lucide-react";
import { useEffect, useState } from "react";
import { Example } from "../studio/DesignHelpers";
import { Button } from "./button";
import {
  rankBySearch,
  SearchMenu,
  SearchMenuItem,
  SearchMenuMessage,
} from "./search-menu";

export const meta = {
  title: "Search Menu",
  group: "Overlays",
  description:
    "Searchable menu on any trigger. The caller filters and renders the rows; the menu handles the popover, search input, keyboard, and highlight. Combobox is built on it.",
};

type CodeSymbol = { name: string; line: number };

const SYMBOLS: CodeSymbol[] = [
  { name: "SearchMenu", line: 7 },
  { name: "SearchMenuCommand", line: 55 },
  { name: "SearchMenuItem", line: 93 },
  { name: "SearchMenuMessage", line: 121 },
  { name: "rankBySearch", line: 129 },
  { name: "CloseSearchMenuContext", line: 5 },
  { name: "useHighlightedSymbol", line: 140 },
  { name: "parseSourceMap", line: 162 },
];

function SymbolRow({ symbol }: { symbol: CodeSymbol }) {
  return (
    <>
      <span className="w-[3ch] shrink-0 text-right font-mono text-body-sm text-label-tertiary tabular-nums">
        {symbol.line}
      </span>
      <span className="min-w-0 truncate">{symbol.name}</span>
    </>
  );
}

function SymbolRows({
  symbols,
  onPick,
}: {
  symbols: CodeSymbol[];
  onPick: (name: string) => void;
}) {
  if (symbols.length === 0)
    return <SearchMenuMessage>No matches</SearchMenuMessage>;
  return symbols.map((symbol) => (
    <SearchMenuItem
      key={symbol.name}
      value={symbol.name}
      onSelect={() => onPick(symbol.name)}
    >
      <SymbolRow symbol={symbol} />
    </SearchMenuItem>
  ));
}

function SymbolMenu({
  filter,
}: {
  filter: (symbols: CodeSymbol[], search: string) => CodeSymbol[];
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlighted, setHighlighted] = useState("");
  const [picked, setPicked] = useState("");
  const visible = filter(SYMBOLS, search);
  return (
    <div className="flex flex-col items-start gap-2">
      <SearchMenu
        open={open}
        onOpenChange={(isOpen) => {
          if (isOpen) setSearch("");
          setOpen(isOpen);
        }}
        placeholder="Go to symbol…"
        search={search}
        onSearchChange={setSearch}
        values={visible.map((symbol) => symbol.name)}
        onHighlightChange={setHighlighted}
        className="w-80"
        trigger={
          <Button icon={Braces} variant="subtle" size="sm" dropdown>
            Symbols
          </Button>
        }
      >
        <SymbolRows symbols={visible} onPick={setPicked} />
      </SearchMenu>
      <span className="text-body-sm text-label-secondary">
        highlighted: {highlighted || "—"} · picked: {picked || "—"}
      </span>
    </div>
  );
}

const bySubstring = (symbols: CodeSymbol[], search: string) => {
  const needle = search.trim().toLowerCase();
  return symbols.filter((symbol) => symbol.name.toLowerCase().includes(needle));
};

const byFuzzyRank = (symbols: CodeSymbol[], search: string) =>
  rankBySearch(symbols, search, (symbol) => symbol.name);

export const Filtering = () => (
  <div className="flex flex-col gap-6">
    <Example label="substring, original order (try “menu”)">
      <SymbolMenu filter={bySubstring} />
    </Example>
    <Example label="rankBySearch, fuzzy and ranked (try “smi”)">
      <SymbolMenu filter={byFuzzyRank} />
    </Example>
  </div>
);

function MessageMenu({ label, message }: { label: string; message: string }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  return (
    <SearchMenu
      open={open}
      onOpenChange={setOpen}
      search={search}
      onSearchChange={setSearch}
      values={[]}
      className="w-80"
      trigger={
        <Button variant="subtle" size="sm" dropdown>
          {label}
        </Button>
      }
    >
      <SearchMenuMessage>{message}</SearchMenuMessage>
    </SearchMenu>
  );
}

export const Messages = () => (
  <div className="flex gap-4">
    <MessageMenu label="Loading" message="Loading symbols…" />
    <MessageMenu label="Empty" message="No symbols in this file" />
    <MessageMenu label="Unavailable" message="Language server not running" />
  </div>
);

type SymbolResults =
  { status: "searching" } | { status: "loaded"; symbols: CodeSymbol[] };

// Earlier results stay up until the next ones arrive, so the list doesn't
// blank on every keystroke.
function useAsyncSymbols(search: string) {
  const [results, setResults] = useState<SymbolResults>({
    status: "searching",
  });
  useEffect(() => {
    const timer = setTimeout(() => {
      setResults({ status: "loaded", symbols: byFuzzyRank(SYMBOLS, search) });
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);
  return results;
}

export const AsyncResults = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlighted, setHighlighted] = useState("");
  const [picked, setPicked] = useState("");
  const results = useAsyncSymbols(search);
  const symbols = results.status === "loaded" ? results.symbols : [];
  return (
    <Example label="results arrive 300 ms after typing; Enter picks the first new row">
      <div className="flex flex-col items-start gap-2">
        <SearchMenu
          open={open}
          onOpenChange={(isOpen) => {
            if (isOpen) setSearch("");
            setOpen(isOpen);
          }}
          placeholder="Go to symbol…"
          search={search}
          onSearchChange={setSearch}
          values={symbols.map((symbol) => symbol.name)}
          onHighlightChange={setHighlighted}
          className="w-80"
          trigger={
            <Button icon={Braces} variant="subtle" size="sm" dropdown>
              Symbols
            </Button>
          }
        >
          {results.status === "searching" ? (
            <SearchMenuMessage>Searching…</SearchMenuMessage>
          ) : (
            <SymbolRows symbols={symbols} onPick={setPicked} />
          )}
        </SearchMenu>
        <span className="text-body-sm text-label-secondary">
          highlighted: {highlighted || "—"} · picked: {picked || "—"}
        </span>
      </div>
    </Example>
  );
};

const MANY_SYMBOLS: CodeSymbol[] = Array.from({ length: 100 }, (_, i) => ({
  name: `${["parse", "render", "format", "resolve", "load"][i % 5]}Symbol${i}`,
  line: i * 10 + 1,
}));

export const LongList = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlighted, setHighlighted] = useState("");
  const [picked, setPicked] = useState("");
  const visible = byFuzzyRank(MANY_SYMBOLS, search);
  return (
    <Example label="100 rows; arrow down, then type to filter">
      <div className="flex flex-col items-start gap-2">
        <SearchMenu
          open={open}
          onOpenChange={(isOpen) => {
            if (isOpen) setSearch("");
            setOpen(isOpen);
          }}
          placeholder="Go to symbol…"
          search={search}
          onSearchChange={setSearch}
          values={visible.map((symbol) => symbol.name)}
          onHighlightChange={setHighlighted}
          className="w-80"
          trigger={
            <Button icon={Braces} variant="subtle" size="sm" dropdown>
              {MANY_SYMBOLS.length} symbols
            </Button>
          }
        >
          <SymbolRows symbols={visible} onPick={setPicked} />
        </SearchMenu>
        <span className="text-body-sm text-label-secondary">
          highlighted: {highlighted || "—"} · picked: {picked || "—"}
        </span>
      </div>
    </Example>
  );
};
