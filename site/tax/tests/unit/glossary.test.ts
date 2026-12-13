import { describe, expect, it } from 'vitest';
import { GLOSSARY } from '@/lib/glossary';
import { remarkGlossary } from '@/lib/remark-glossary';

type Node = {
  type: string;
  value?: string;
  name?: string;
  children?: Node[];
  attributes?: { value: string }[];
};

const para = (...children: Node[]): Node => ({ type: 'paragraph', children });
const text = (value: string): Node => ({ type: 'text', value });

function run(tree: Node): Node {
  remarkGlossary()(tree as never);
  return tree;
}

const termIds = (node: Node): string[] =>
  (node.children ?? []).flatMap((child) =>
    child.type === 'mdxJsxTextElement' && child.name === 'Term'
      ? [child.attributes?.[0]?.value ?? '']
      : termIds(child),
  );

describe('remarkGlossary', () => {
  it('marks only the first use of a term in the whole post', () => {
    const tree = run({
      type: 'root',
      children: [para(text('Check AIS. Then AIS again.')), para(text('AIS'))],
    });
    expect(termIds(tree)).toEqual(['ais']);
  });

  it('keeps word boundaries and acronym case', () => {
    const tree = run({ type: 'root', children: [para(text('PANEL members and pan cakes; TDS, (PAN).'))] });
    expect(termIds(tree)).toEqual(['tds', 'pan']);
  });

  it('matches lowercase phrases without case and keeps the original text', () => {
    const tree = run({ type: 'root', children: [para(text('The Tax Year starts in April.'))] });
    const p = tree.children?.[0];
    expect(termIds(tree)).toEqual(['tax-year']);
    expect(p?.children?.map((c) => c.value ?? c.children?.[0]?.value).join('')).toBe(
      'The Tax Year starts in April.',
    );
  });

  it('skips headings, links and JSX', () => {
    const tree = run({
      type: 'root',
      children: [
        { type: 'heading', children: [text('AIS')] },
        { type: 'link', children: [text('TDS')] },
        { type: 'mdxJsxFlowElement', children: [para(text('RNOR'))] },
      ],
    });
    expect(termIds(tree)).toEqual([]);
  });

  it('has unique ids', () => {
    expect(new Set(GLOSSARY.map((t) => t.id)).size).toBe(GLOSSARY.length);
  });
});
