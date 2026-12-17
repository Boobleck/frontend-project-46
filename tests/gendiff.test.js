import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import genDiff from '../src/index.js';

const getFixturePath = (name) =>
  path.join(import.meta.dirname, '..', 'fixtures', name);

const readFixture = (name) =>
  readFileSync(getFixturePath(name), 'utf-8');

describe('gendiff', () => {
  const pairs = [
    ['file1.json', 'file2.json'],
    ['file1.yml', 'file2.yml'],
  ];

  describe.each(pairs)('pair %s ↔ %s', (f1, f2) => {
    it('stylish (default)', () => {
      const expected = readFixture('expected_stylish.txt');
      expect(genDiff(getFixturePath(f1), getFixturePath(f2))).toBe(expected);
    });

    it('plain', () => {
      const expected = readFixture('expected_plain.txt');
      expect(genDiff(getFixturePath(f1), getFixturePath(f2), 'plain')).toBe(expected);
    });

    it('json', () => {
      const expected = readFixture('expected_json.txt');
      expect(genDiff(getFixturePath(f1), getFixturePath(f2), 'json')).toBe(expected);
    });
  });

  it('throws on unknown format', () => {
    expect(() =>
      genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'), 'xml'),
    ).toThrow(/Unknown format: xml/);
  });
});
