const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const downloadsDir = path.join(rootDir, "downloads");
const manifestPath = path.join(rootDir, "manifest.json");

function getFiles() {
  if (!fs.existsSync(downloadsDir)) {
    return [];
  }

  const entries = fs.readdirSync(downloadsDir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith(".")) {
      continue;
    }

    const fullPath = path.join(downloadsDir, entry.name);
    const stat = fs.statSync(fullPath);

    files.push({
      name: entry.name,
      url: "downloads/" + encodeURIComponent(entry.name),
      size: stat.size,
      updatedAt: stat.mtime.toISOString(),
      mtimeMs: stat.mtimeMs,
    });
  }

  files.sort((a, b) => b.mtimeMs - a.mtimeMs);

  return files.map(({ mtimeMs, ...rest }) => rest);
}

const manifest = {
  generatedAt: new Date().toISOString(),
  files: getFiles(),
};

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
console.log(`Generated manifest.json with ${manifest.files.length} file(s).`);
