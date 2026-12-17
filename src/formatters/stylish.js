const INDENT = 4;

const stringifyValue = (value, depth) => {
  if (value === null) return 'null';
  if (typeof value !== 'object') return String(value);
  if (Array.isArray(value)) return JSON.stringify(value);

  const entries = Object.entries(value);
  if (entries.length === 0) return '{}';

  const childIndent = ' '.repeat((depth + 1) * INDENT);
  const lines = entries.map(
    ([k, v]) => `${childIndent}${k}: ${stringifyValue(v, depth + 1)}`,
  );
  return `{\n${lines.join('\n')}\n${' '.repeat(depth * INDENT)}}`;
};

const iter = (nodes, depth) =>
  nodes.map((node) => {
    const signIndent = ' '.repeat(depth * INDENT - 2);
    const baseIndent = ' '.repeat(depth * INDENT);

    switch (node.type) {
      case 'nested': {
        if (node.children.length === 0) {
          return `${signIndent}  ${node.key}: {}`;
        }
        return `${signIndent}  ${node.key}: {\n${iter(node.children, depth + 1)}\n${baseIndent}}`;
      }
      case 'unchanged':
        return `${signIndent}  ${node.key}: ${stringifyValue(node.value, depth)}`;
      case 'removed':
        return `${signIndent}- ${node.key}: ${stringifyValue(node.value, depth)}`;
      case 'added':
        return `${signIndent}+ ${node.key}: ${stringifyValue(node.value, depth)}`;
      case 'changed':
        return `${signIndent}- ${node.key}: ${stringifyValue(node.value1, depth)}\n` +
               `${signIndent}+ ${node.key}: ${stringifyValue(node.value2, depth)}`;
      default:
        throw new Error(`Unknown node type: ${node.type}`);
    }
  }).join('\n');

export default (tree) => `{\n${iter(tree, 1)}\n}`;