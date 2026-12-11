export interface Backlink {
  path: string;
  title: string;
}

export interface EditorOptions {
  doc?: string;
  kind?: 'markdown' | 'plain';
  format?: string;
  lineReordering?: boolean;
  showLineNumbers?: boolean;
  onChange?(text: string): void;
  /** 点了链接或 wiki 时调用。href 与 wiki 恰有一个有值；from 是这段链接在文档里的起点。 */
  onOpenLink?(target: { href: string | null; wiki: string | null; from: number }): void;
  /** 光标或内容变化时回传当前选区带哪些格式，供格式栏点亮按钮。 */
  onFormats?(fmt: Record<string, boolean | number>): void;
  /** 撤销/重做栈里有没有东西，供按钮置灰；只在文档变化时回传。 */
  onHistory?(state: { undo: boolean; redo: boolean }): void;
}

export interface EditorHandle {
  getDoc(): string;
  setDoc(text: string): void;
  /** 只更新界面里的反向链接，不改 Markdown 或撤销记录。 */
  setBacklinks(items: Backlink[], open: (path: string) => void): void;
  /** 在选区上切换一种格式（加粗、标题、列表…）；kind 见 bundle 的 toggleFormat。 */
  toggleFmt(kind: string): void;
  setLineNumbers(on: boolean): void;
  /** 退一步/进一步；栈空了是空操作。 */
  undo(): void;
  redo(): void;
  focus(): void;
  handleTitleClick(event: MouseEvent): boolean;
  placeEmptyTitleCaret(focus?: boolean): boolean;
  destroy(): void;
  view?: { requestMeasure(): void; scrollDOM: HTMLElement };
}

export function createEditor(parent: HTMLElement, options?: EditorOptions): EditorHandle;
export function wikiTargets(text: string): string[];
export function ensureMarkdownScaffold(text?: string): string;
export function toggleNthTask(text: string, index: number): string;
export function extractWikiLinks(text: string): Array<{
  raw: string; id: string | null; title: string; from: number; to: number;
}>;
export function matchFrontMatter(text?: string): {
  fence: string; from: number; to: number; body: string; yaml: string;
} | null;
