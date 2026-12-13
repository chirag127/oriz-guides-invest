// Remark plugin: turns ```mermaid code blocks into <Mermaid chart="..." /> (an MDX JSX element).
interface MdNode {
  type: string;
  lang?: string | null;
  value?: string;
  name?: string;
  attributes?: { type: string; name: string; value: string }[];
  children?: MdNode[];
}

function walk(node: MdNode): void {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type === 'code' && child.lang === 'mermaid') {
      return {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: child.value ?? '' }],
        children: [],
      };
    }
    walk(child);
    return child;
  });
}

export function remarkMermaid() {
  return (tree: MdNode) => walk(tree);
}
