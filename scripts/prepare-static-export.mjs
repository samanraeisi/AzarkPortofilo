import { copyFile, mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("out");

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(entryPath)));
    } else if (entry.isFile()) {
      files.push(entryPath);
    }
  }

  return files;
}

for (const sourcePath of await collectFiles(outputDirectory)) {
  const relativePath = path.relative(outputDirectory, sourcePath);
  const segments = relativePath.split(path.sep);
  const payloadIndex = segments.findIndex(
    (segment, index) => index < segments.length - 1 && segment.startsWith("__next."),
  );

  if (payloadIndex === -1) continue;

  const routeDirectory = segments.slice(0, payloadIndex);
  const flattenedPayload = segments.slice(payloadIndex).join(".");
  const targetPath = path.join(outputDirectory, ...routeDirectory, flattenedPayload);

  await mkdir(path.dirname(targetPath), { recursive: true });
  await copyFile(sourcePath, targetPath);
}