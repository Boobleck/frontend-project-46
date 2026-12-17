const stringifyPlain = (value) => {
  if (value === null) return 'null';
  if (typeof value === 'object') return '[complex value]';
  if (typeof value === 'string') return `'${value}'`;
  return String(value);
};

const iter = (nodes, parentPath) =>
  nodes.flatMap((node) => {
    const fullPath = parentPath ? `${parentPath}.${node.key}` : node.key;

    switch (node.type) {
      case 'nested':
        return iter(node.children, fullPath);
      case 'added':
        return [`Property '${fullPath}' was added with value: ${stringifyPlain(node.value)}`];
      case 'removed':
        return [`Property '${fullPath}' was removed`];
      case 'changed':
        return [
          `Property '${fullPath}' was updated. From ${stringifyPlain(node.value1)} to ${stringifyPlain(node.value2)}`,
        ];
      case 'unchanged':
        return [];
      default:
        throw new Error(`Unknown node type: ${node.type}`);
    }
  });

export default (tree) => iter(tree, '').join('\n');