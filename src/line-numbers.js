import { Decoration, EditorView, ViewPlugin } from "@codemirror/view";
import { gripColumn, rowAnchor } from "./line-reorder.js";

function visibleNumbers(view, { first, title }) {
  const { doc } = view.state;
  const numbers = [];
  let last = first - 1;
  for (const { from, to } of view.visibleRanges) {
    const start = Math.max(last + 1, doc.lineAt(from).number);
    const end = doc.lineAt(to).number;
    for (let number = start; number <= end; number++) {
      if (number === title) continue;
      numbers.push(Decoration.line({
        attributes: { "data-line-number": String(number) },
      }).range(doc.line(number).from));
    }
    last = Math.max(last, end);
  }
  return Decoration.set(numbers);
}

const theme = EditorView.theme({
  ".cm-content": { paddingInlineStart: "32px" },
  ".cm-line[data-line-number]": { position: "relative" },
  ".cm-line[data-line-number]::after": {
    content: "attr(data-line-number)",
    position: "absolute",
    left: "var(--line-number-x, -18px)",
    top: "var(--line-number-center, 50%)",
    transform: "translate(-50%, -50%)",
    font: "400 var(--line-number-size, 11px)/1 system-ui, sans-serif",
    fontVariantNumeric: "tabular-nums",
    inlineSize: "max-content",
    whiteSpace: "nowrap",
    color: "var(--dim, currentColor)",
    opacity: ".65",
    pointerEvents: "none",
    userSelect: "none",
  },
  ".cm-line.cm-md-title-empty::after, .cm-line.cm-md-table-sep::after, .cm-line[data-reorder-grip]::after": {
    visibility: "hidden",
  },
});

export function markdownLineNumbers(numberingRange) {
  const numbers = ViewPlugin.fromClass(class {
    constructor(view) {
      this.range = numberingRange(view.state);
      this.decorations = visibleNumbers(view, this.range);
      this.measure = {
        read(view) {
          const { iconCenter } = gripColumn(view);
          return Array.from(view.contentDOM.querySelectorAll(".cm-line[data-line-number]"), (row) => {
            const box = row.getBoundingClientRect();
            const size = Math.min(11, row.clientHeight);
            const half = size / 2;
            const anchor = rowAnchor(view, row).y - box.top - row.clientTop;
            const center = Math.max(half, Math.min(row.clientHeight - half, anchor));
            return { row, size, center, x: iconCenter - box.left - row.clientLeft };
          });
        },
        write(positions) {
          for (const { row, size, center, x } of positions) {
            row.style.setProperty("--line-number-x", x + "px");
            row.style.setProperty("--line-number-size", size + "px");
            row.style.setProperty("--line-number-center", center + "px");
          }
        },
      };
      view.requestMeasure(this.measure);
    }

    update(update) {
      if (update.docChanged) this.range = numberingRange(update.state);
      if (update.docChanged || update.viewportChanged) {
        this.decorations = visibleNumbers(update.view, this.range);
      }
      if (update.docChanged || update.viewportChanged || update.geometryChanged || update.selectionSet) {
        update.view.requestMeasure(this.measure);
      }
    }
  }, { decorations: (plugin) => plugin.decorations });

  return [numbers, theme];
}
