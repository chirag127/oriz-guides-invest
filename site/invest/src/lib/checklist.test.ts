import { describe, expect, it } from 'vitest';
import { remarkChecklist, SOURCE_NOTES_TITLE } from '~/lib/checklist';

const text = (value: string) => ({ type: 'text', value });
const heading = (depth: number, value: string) => ({ type: 'heading', depth, children: [text(value)] });
const item = (value: string) => ({
  type: 'listItem',
  children: [{ type: 'paragraph', children: [text(value)] }],
});
const list = (...values: string[]) => ({ type: 'list', children: values.map(item) });
const para = (value: string) => ({ type: 'paragraph', children: [text(value)] });

function run(children: unknown[]) {
  const tree = { children } as never;
  const file = { data: {} as { astro?: { frontmatter?: Record<string, unknown> } } };
  (remarkChecklist() as (t: never, f: typeof file) => void)(tree, file);
  return { children: (tree as { children: unknown[] }).children, frontmatter: file.data.astro?.frontmatter };
}

describe('remarkChecklist', () => {
  it('moves the post own checklist list to frontmatter and removes it from the body', () => {
    const { children, frontmatter } = run([
      heading(2, 'Intro'),
      para('Body'),
      heading(2, 'Checklist before you buy'),
      list('Check the rating', 'Read the offer document'),
      para('Related: x'),
      heading(2, 'Sources'),
      list('SEBI'),
    ]);
    expect(frontmatter?.checklist).toEqual(['Check the rating', 'Read the offer document']);
    expect(frontmatter?.checklistTitle).toBe('Checklist before you buy');
    expect(children).toHaveLength(5);
    expect(JSON.stringify(children)).not.toContain('Check the rating');
  });

  it('never invents a checklist when the post has none', () => {
    const { children, frontmatter } = run([heading(2, 'Intro'), list('Not a checklist section')]);
    expect(frontmatter).toBeUndefined();
    expect(children).toHaveLength(2);
  });

  it('keeps a checklist heading that holds no list', () => {
    const { children, frontmatter } = run([heading(2, 'Checklist'), para('Only prose')]);
    expect(frontmatter).toBeUndefined();
    expect(children).toHaveLength(2);
  });

  it('renames the body Sources heading so the layout list is the only Sources section', () => {
    const { children } = run([heading(2, 'Sources'), list('SEBI')]);
    expect(JSON.stringify(children[0])).toContain(SOURCE_NOTES_TITLE);
  });

  it('lifts the last checklist section when a post has two', () => {
    const { children, frontmatter } = run([
      heading(2, 'A checklist before buying on a tip'),
      list('Early item'),
      heading(2, 'Checklist'),
      list('Closing item one', 'Closing item two'),
    ]);
    expect(frontmatter?.checklist).toEqual(['Closing item one', 'Closing item two']);
    expect(children).toHaveLength(2);
  });
});
