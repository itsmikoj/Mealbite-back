export function pascalCase(str: string): string {
  return str
    .split(/[-_\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
}

export function kebabCase(str: string): string {
  return str
    .split(/[-_\s]+/)
    .map((word) => word.toLowerCase())
    .join("-");
}

export function camelCase(str: string): string {
  const pascal = pascalCase(str);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}

export function snakeCase(str: string): string {
  return str
    .split(/[-_\s]+/)
    .map((word) => word.toLowerCase())
    .join("_");
}