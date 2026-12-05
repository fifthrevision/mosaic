const TAILWIND_SIZE = /^text-(xs|sm|md|base|lg|xl|[2-9]xl)$/;
const ARBITRARY_SIZE = /^text-\[[\d.]+(px|rem|em)\]$/;
const LINE_HEIGHT =
  /^leading-(none|tight|snug|normal|relaxed|loose|[\d.]+|\[.+\])$/;
const RAMP_STEP = /^text-(heading-(lg|md)|body-(lg|md|sm|xs))$/;

const RAMP_HINT =
  "text-heading-lg (18), text-heading-md (16), text-body-lg (16), text-body-md (14), text-body-sm (13)";

function stripVariants(token) {
  let depth = 0;
  let lastColon = -1;
  for (let i = 0; i < token.length; i++) {
    if (token[i] === "[") depth++;
    else if (token[i] === "]") depth--;
    else if (token[i] === ":" && depth === 0) lastColon = i;
  }
  return token.slice(lastColon + 1).replace(/^!|!$/g, "");
}

function classTokens(text) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const utility = stripVariants(raw);
      const slash = utility.indexOf("/");
      return slash === -1
        ? { raw, base: utility, modifier: null }
        : {
            raw,
            base: utility.slice(0, slash),
            modifier: utility.slice(slash + 1),
          };
    });
}

function classStringRule({ meta, check }) {
  return {
    meta: { type: "problem", ...meta },
    create(context) {
      function inspect(node, text) {
        for (const token of classTokens(text)) {
          const messageId = check(token);
          if (messageId) {
            context.report({ node, messageId, data: { token: token.raw } });
          }
        }
      }
      return {
        Literal(node) {
          if (typeof node.value !== "string") return;
          if (node.parent.type === "ImportDeclaration") return;
          inspect(node, node.value);
        },
        TemplateElement(node) {
          inspect(node, node.value.cooked ?? node.value.raw);
        },
      };
    },
  };
}

const typeScale = classStringRule({
  meta: {
    messages: {
      tailwindSize: `\`{{token}}\` isn't in mosaic's type ramp. Use a step: ${RAMP_HINT}. See mosaic's skills/mosaic/SKILL.md.`,
      arbitrarySize: `\`{{token}}\` hard-codes a font size. Use a step: ${RAMP_HINT}. See mosaic's skills/mosaic/SKILL.md.`,
    },
  },
  check({ base }) {
    if (TAILWIND_SIZE.test(base)) return "tailwindSize";
    if (ARBITRARY_SIZE.test(base)) return "arbitrarySize";
    return null;
  },
});

const noLineHeight = classStringRule({
  meta: {
    messages: {
      lineHeight:
        "`{{token}}` overrides the line height. Text inherits a constant line height from body; don't set one per element. See mosaic's skills/mosaic/SKILL.md.",
    },
  },
  check({ base, modifier }) {
    if (LINE_HEIGHT.test(base)) return "lineHeight";
    if (RAMP_STEP.test(base) && modifier !== null) return "lineHeight";
    return null;
  },
});

const noCaption = classStringRule({
  meta: {
    messages: {
      caption:
        "`{{token}}` is reserved for mosaic component internals (badges, tooltips, code). App text uses text-body-sm or larger. See mosaic's skills/mosaic/SKILL.md.",
    },
  },
  check({ base }) {
    return base === "text-body-xs" ? "caption" : null;
  },
});

const formLabel = {
  meta: {
    type: "problem",
    messages: {
      bareLabel:
        "Use `Label` from @fifthrevision/mosaic/label instead of a bare <label> (`variant: hidden` for screen-reader-only labels).",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.type === "JSXIdentifier" && node.name.name === "label") {
          context.report({ node, messageId: "bareLabel" });
        }
      },
    };
  },
};

const plugin = {
  meta: { name: "@fifthrevision/mosaic" },
  rules: {
    "type-scale": typeScale,
    "no-line-height": noLineHeight,
    "no-caption": noCaption,
    "form-label": formLabel,
  },
};

plugin.configs = {
  recommended: {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { mosaic: plugin },
    rules: {
      "mosaic/type-scale": "error",
      "mosaic/no-line-height": "error",
      "mosaic/no-caption": "error",
      "mosaic/form-label": "error",
    },
  },
};

export default plugin;
