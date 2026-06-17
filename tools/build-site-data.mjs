import { createHash } from "node:crypto";
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { basename, join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const kbRoot = join(root, "kbs");
const graphRoot = join(root, "graphify");
const dataRoot = join(root, "public", "data");

const kbTitles = new Map([
  ["focusopia", "Focusopia"],
  ["cvpr-2026-papers", "CVPR 2026 Papers"],
  ["iclr-2026-papers", "ICLR 2026 Papers"],
  ["icra-2026-papers", "ICRA 2026 Papers"],
  ["iros-2026-papers", "IROS 2026 Papers"],
]);

const graphByKb = new Map([
  ["focusopia", "kb-graphify-out"],
  ["cvpr-2026-papers", "cvpr-2026-papers"],
  ["iclr-2026-papers", "iclr-2026-papers"],
  ["icra-2026-papers", "icra-2026-papers"],
  ["iros-2026-papers", "iros-2026-papers"],
]);

function normalizePath(path) {
  return path.split("/").filter(Boolean).join("/");
}

function titleFromMarkdown(markdown, filePath) {
  const heading = markdown.match(/^#\s+(.+)$/m);
  if (heading) return heading[1].trim();
  return basename(filePath, ".md").replace(/[-_]+/g, " ");
}

function plainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[[^\]]+\]\(([^)]+)\)/g, "$1")
    .replace(/[#>*_\-|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function walk(dir, files = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path, files);
    } else if (entry.isFile()) {
      files.push(path);
    }
  }
  return files;
}

async function readJson(path, fallback = null) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return fallback;
  }
}

async function graphSummary(graphDir) {
  const summaryPath = join(graphRoot, graphDir, "graphify-kb-build-summary.json");
  const reportPath = join(graphRoot, graphDir, "GRAPH_REPORT.md");
  const communitiesPath = join(graphRoot, graphDir, "communities.json");
  const summary = await readJson(summaryPath, {});
  const communities = await readJson(communitiesPath, []);
  const report = await readFile(reportPath, "utf8").catch(() => "");
  const godNodes = [];
  const godSection = report.match(/## God Nodes[\s\S]*?(?=\n## |\n### |$)/);
  if (godSection) {
    for (const line of godSection[0].split("\n")) {
      const match = line.match(/^\d+\.\s+(.+)$/);
      if (match) godNodes.push(match[1]);
    }
  }
  return {
    graphDir,
    nodes: Number(summary.nodes || 0),
    edges: Number(summary.edges || 0),
    communities: Number(summary.communities || (Array.isArray(communities) ? communities.length : 0)),
    htmlWritten: Boolean(summary.html?.written),
    godNodes: godNodes.slice(0, 12),
    reportPath: `graphify/${graphDir}/GRAPH_REPORT.md`,
    graphPath: `graphify/${graphDir}/graph.json`,
  };
}

const kbDirs = (await readdir(kbRoot, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const manifest = {
  generatedAt: new Date().toISOString(),
  repo: {
    owner: "larksq",
    name: "focusopia-kbs",
    branch: "main",
    url: "https://github.com/larksq/focusopia-kbs",
    rawBase: "https://raw.githubusercontent.com/larksq/focusopia-kbs/main",
  },
  totals: {
    kbs: 0,
    notes: 0,
    bytes: 0,
    graphNodes: 0,
    graphEdges: 0,
  },
  kbs: [],
};

const searchIndex = {
  generatedAt: manifest.generatedAt,
  notes: [],
};

for (const slug of kbDirs) {
  const dir = join(kbRoot, slug);
  const graph = await graphSummary(graphByKb.get(slug) || slug);
  const files = (await walk(dir)).filter((path) => path.endsWith(".md")).sort();
  let bytes = 0;
  const folders = new Map();

  for (const file of files) {
    const body = await readFile(file, "utf8");
    const rel = normalizePath(relative(root, file));
    const fileStat = await stat(file);
    const folder = normalizePath(relative(dir, join(file, ".."))) || ".";
    bytes += fileStat.size;
    folders.set(folder, (folders.get(folder) || 0) + 1);
    const text = plainText(body);
    searchIndex.notes.push({
      id: createHash("sha1").update(rel).digest("hex").slice(0, 12),
      kb: slug,
      kbTitle: kbTitles.get(slug) || slug,
      title: titleFromMarkdown(body, file),
      path: rel,
      folder,
      bytes: fileStat.size,
      snippet: text.slice(0, 1800),
    });
  }

  manifest.kbs.push({
    slug,
    title: kbTitles.get(slug) || slug,
    path: `kbs/${slug}`,
    noteCount: files.length,
    bytes,
    folders: Array.from(folders, ([name, noteCount]) => ({ name, noteCount })).sort((a, b) =>
      a.name.localeCompare(b.name),
    ),
    graph,
  });
  manifest.totals.notes += files.length;
  manifest.totals.bytes += bytes;
  manifest.totals.graphNodes += graph.nodes;
  manifest.totals.graphEdges += graph.edges;
}

manifest.totals.kbs = manifest.kbs.length;

await writeFile(join(dataRoot, "kb-index.json"), `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
await writeFile(join(dataRoot, "search-index.json"), `${JSON.stringify(searchIndex)}\n`, "utf8");

console.log(`indexed ${manifest.totals.notes} notes across ${manifest.totals.kbs} KBs`);
