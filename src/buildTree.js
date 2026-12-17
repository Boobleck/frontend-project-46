import _ from 'lodash';

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

const makeNode = (key, type, value, children) => {
  if (type === 'nested') return { key, type, children };
  if (type === 'changed') return { key, type, value1: value[0], value2: value[1] };
  return { key, type, value };
};

export default function buildTree(data1, data2) {
  const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)));

  return keys.map((key) => {
    if (!Object.hasOwn(data2, key)) {
      return makeNode(key, 'removed', data1[key]);
    }
    if (!Object.hasOwn(data1, key)) {
      return makeNode(key, 'added', data2[key]);
    }

    const val1 = data1[key];
    const val2 = data2[key];

    if (isObject(val1) && isObject(val2)) {
      return makeNode(key, 'nested', null, buildTree(val1, val2));
    }
    if (val1 !== val2) {
      return makeNode(key, 'changed', [val1, val2]);
    }
    return makeNode(key, 'unchanged', val1);
  });
}