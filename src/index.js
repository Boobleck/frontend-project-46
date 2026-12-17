import { readFileSync } from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildTree from './buildTree.js';
import format from './formatters/index.js';

const getFormat = (filepath) => path.extname(filepath).slice(1).toLowerCase();

export default function genDiff(filepath1, filepath2, formatName = 'stylish') {
  const fullPath1 = path.resolve(process.cwd(), filepath1);
  const fullPath2 = path.resolve(process.cwd(), filepath2);

  const data1 = parse(readFileSync(fullPath1, 'utf-8'), getFormat(fullPath1));
  const data2 = parse(readFileSync(fullPath2, 'utf-8'), getFormat(fullPath2));

  const tree = buildTree(data1, data2);
  return format(tree, formatName);
}