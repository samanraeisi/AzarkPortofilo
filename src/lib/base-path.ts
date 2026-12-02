const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";

export const BASE_PATH = configuredBasePath
  ? `/${configuredBasePath.replace(/^\/+|\/+$/g, "")}`
  : "";

export function withBasePath(path: string): string {
  if (
    !BASE_PATH ||
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path === BASE_PATH ||
    path.startsWith(`${BASE_PATH}/`)
  ) {
    return path;
  }

  return `${BASE_PATH}${path}`;
}

export function stripBasePath(path: string): string {
  if (path === BASE_PATH) return "/";
  return BASE_PATH && path.startsWith(`${BASE_PATH}/`)
    ? path.slice(BASE_PATH.length)
    : path;
}