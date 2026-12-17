import yaml from 'js-yaml';

export default function parse(content, format) {
  switch (format) {
    case 'json':
      return JSON.parse(content);
    case 'yaml':
    case 'yml':
      return yaml.load(content);
    default:
      throw new Error(`Unknown format: ${format}`);
  }
}