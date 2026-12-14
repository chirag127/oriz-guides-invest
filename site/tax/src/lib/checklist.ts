/**
 * Remark plugin for the shared GuideLayout.
 *
 * - Lifts the post's own `## ...checklist...` section (the heading and its lists) out of the body.
 *   The list items go to the module frontmatter (`checklist`, `checklistTitle`) so the layout
 *   renders them once as an interactive checklist. A post without such a list is left untouched,
 *   so nothing is ever invented.
 * - Renames a body `## Sources` heading to `## Source notes`, because the layout now renders the
 *   linked Sources list from the post frontmatter. The notes in the body stay as they are.
 */
interface MdNode {
  type: string;
  depth?: number;
  value?: unknown;
  children?: MdNode[];
}

interface Tree {
  children: MdNode[];
}

interface AstroFile {
  data: { astro?: { frontmatter?: Record<string, unknown> } };
}

export interface ChecklistSection {
  heading: number;
  lists: number[];
  title: string;
}

export const SOURCE_NOTES_TITLE = 'Source notes';

function textOf(node: MdNode): string {
  if ((node.type === 'text' || node.type === 'inlineCode') && typeof node.value === 'string')
    return node.value;
  return (node.children ?? []).map(textOf).join('');
}

/** Last h2/h3 (the closing summary list) whose text contains "checklist" and that holds at least one list before the next heading. */
export function findChecklistSection(nodes: readonly MdNode[]): ChecklistSection | null {
  let found: ChecklistSection | null = null;
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (node?.type !== 'heading' || (node.depth !== 2 && node.depth !== 3)) continue;
    const title = textOf(node).replace(/\s+/g, ' ').trim();
    if (!/checklist/i.test(title)) continue;
    const lists: number[] = [];
    for (let j = i + 1; j < nodes.length && nodes[j]?.type !== 'heading'; j++) {
      if (nodes[j]?.type === 'list') lists.push(j);
    }
    if (lists.length > 0) found = { heading: i, lists, title };
  }
  return found;
}

/** Top-level list item text (paragraph text only; nested lists are skipped). */
function itemsOf(list: MdNode): string[] {
  const items: string[] = [];
  for (const item of list.children ?? []) {
    const text = (item.children ?? [])
      .filter((child) => child.type === 'paragraph')
      .map(textOf)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (text) items.push(text);
  }
  return items;
}

export function remarkChecklist() {
  return (tree: Tree, file: AstroFile): void => {
    const extra: Record<string, unknown> = {};

    const found = findChecklistSection(tree.children);
    if (found) {
      const items = found.lists.flatMap((index) => itemsOf(tree.children[index] as MdNode));
      if (items.length > 0) {
        for (const index of [...found.lists, found.heading].sort((a, b) => b - a)) {
          tree.children.splice(index, 1);
        }
        extra.checklist = items;
        extra.checklistTitle = found.title;
      }
    }

    for (const node of tree.children) {
      if (node.type !== 'heading' || node.depth !== 2) continue;
      if (!/^sources(?: and how we checked)?$/i.test(textOf(node).trim())) continue;
      node.children = [{ type: 'text', value: SOURCE_NOTES_TITLE }];
      break;
    }

    if (Object.keys(extra).length > 0) {
      file.data.astro ??= {};
      file.data.astro.frontmatter = { ...file.data.astro.frontmatter, ...extra };
    }
  };
}
