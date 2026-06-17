const state = {
  manifest: null,
  search: null,
};

const $ = (id) => document.getElementById(id);

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function kbAliases(kb) {
  return [kb.slug, kb.title, kb.title.replace(/\s+/g, "-")].map(normalize);
}

function findKb(question) {
  const normalized = normalize(question);
  return state.manifest.kbs.find((kb) => kbAliases(kb).some((alias) => alias && normalized.includes(alias)));
}

function terms(question) {
  return normalize(question)
    .split(/\s+/)
    .filter((term) => term.length > 2 && !["how", "many", "there", "what", "with", "notes", "note", "about"].includes(term));
}

function scoreNote(note, queryTerms) {
  const haystack = normalize(`${note.title} ${note.path} ${note.snippet}`);
  return queryTerms.reduce((score, term) => score + (haystack.includes(term) ? 1 : 0), 0);
}

function topNotes(question, limit = 8) {
  const queryTerms = terms(question);
  if (!queryTerms.length) return [];
  return state.search.notes
    .map((note) => ({ note, score: scoreNote(note, queryTerms) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.note.bytes - a.note.bytes)
    .slice(0, limit)
    .map((item) => item.note);
}

function isInventoryQuestion(question) {
  const normalized = normalize(question);
  return (
    normalized.includes("how many") ||
    normalized.includes("count") ||
    normalized.includes("graph") ||
    normalized.includes("node") ||
    normalized.includes("edge")
  );
}

function deterministicAnswer(question) {
  const normalized = normalize(question);
  const kb = findKb(question);

  if (normalized.includes("how many") && normalized.includes("note")) {
    if (kb) {
      return `${kb.title} has ${formatNumber(kb.noteCount)} notes. Its Graphify output has ${formatNumber(
        kb.graph.nodes,
      )} nodes, ${formatNumber(kb.graph.edges)} edges, and ${formatNumber(kb.graph.communities)} communities.`;
    }
    return `There are ${formatNumber(state.manifest.totals.notes)} notes across ${state.manifest.totals.kbs} KBs.`;
  }

  if (normalized.includes("how many") && normalized.includes("kb")) {
    return `There are ${state.manifest.totals.kbs} KBs in the database: ${state.manifest.kbs
      .map((item) => `${item.title} (${formatNumber(item.noteCount)} notes)`)
      .join(", ")}.`;
  }

  if (normalized.includes("graph") || normalized.includes("node") || normalized.includes("edge")) {
    if (kb) {
      return `${kb.title} Graphify summary: ${formatNumber(kb.graph.nodes)} nodes, ${formatNumber(
        kb.graph.edges,
      )} edges, ${formatNumber(kb.graph.communities)} communities. Top reported nodes: ${kb.graph.godNodes
        .slice(0, 5)
        .join("; ") || "none listed"}.`;
    }
    return `All Graphify outputs together have ${formatNumber(state.manifest.totals.graphNodes)} nodes and ${formatNumber(
      state.manifest.totals.graphEdges,
    )} edges.`;
  }

  const notes = topNotes(question, 5);
  if (notes.length) {
    return `I found ${notes.length} relevant notes. Top matches:\n${notes
      .map((note, index) => `${index + 1}. ${note.title} - ${note.kbTitle} - ${note.path}`)
      .join("\n")}`;
  }

  return `I can answer from ${formatNumber(state.manifest.totals.notes)} notes across ${state.manifest.totals.kbs} KBs. Try naming a KB, topic, or Graphify entity.`;
}

function addMessage(role, text, sources = []) {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  if (sources.length) {
    const sourceList = document.createElement("div");
    sourceList.className = "sources";
    for (const source of sources) {
      const a = document.createElement("a");
      a.className = "source";
      a.href = `${state.manifest.repo.url}/blob/${state.manifest.repo.branch}/${source.path}`;
      a.target = "_blank";
      a.rel = "noreferrer";
      a.textContent = source.path;
      sourceList.append(a);
    }
    message.append(sourceList);
  }
  $("messages").append(message);
  message.scrollIntoView({ block: "end" });
}

async function fetchContext(notes) {
  const selected = notes.slice(0, 5);
  const fetched = [];
  for (const note of selected) {
    const url = `${state.manifest.repo.rawBase}/${note.path}`;
    try {
      const response = await fetch(url);
      const text = response.ok ? await response.text() : note.snippet;
      fetched.push({ ...note, text: text.slice(0, 9000) });
    } catch {
      fetched.push({ ...note, text: note.snippet });
    }
  }
  return fetched;
}

function buildPrompt(question, context) {
  const inventory = state.manifest.kbs
    .map(
      (kb) =>
        `- ${kb.title} (${kb.slug}): ${kb.noteCount} notes; Graphify ${kb.graph.nodes} nodes, ${kb.graph.edges} edges, ${kb.graph.communities} communities.`,
    )
    .join("\n");
  const notes = context
    .map((note, index) => `SOURCE ${index + 1}: ${note.path}\nTITLE: ${note.title}\n${note.text}`)
    .join("\n\n");
  return `You answer questions about the Focusopia KB repository. Use the inventory and sources below. For count questions, use the inventory exactly. Cite source paths when discussing note content.\n\nINVENTORY\n${inventory}\n\nQUESTION\n${question}\n\nSOURCES\n${notes}`;
}

async function callGemini(model, apiKey, prompt) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2 },
    }),
  });
  const json = await response.json();
  if (!response.ok) throw new Error(json.error?.message || `Gemini request failed with ${response.status}`);
  return json.candidates?.[0]?.content?.parts?.map((part) => part.text).join("") || "No Gemini response text returned.";
}

async function callOpenAi(model, apiKey, prompt) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, input: prompt, temperature: 0.2 }),
  });
  const json = await response.json();
  if (!response.ok) throw new Error(json.error?.message || `OpenAI request failed with ${response.status}`);
  if (json.output_text) return json.output_text;
  return (
    json.output
      ?.flatMap((item) => item.content || [])
      .map((item) => item.text || "")
      .join("") || "No OpenAI response text returned."
  );
}

async function answer(question) {
  const provider = $("provider").value;
  const model = $("model").value.trim();
  const apiKey = $("apiKey").value.trim();
  const sources = isInventoryQuestion(question) ? [] : topNotes(question, 8);

  if (provider === "deterministic") {
    return { text: deterministicAnswer(question), sources };
  }

  if (!apiKey) {
    return { text: `${deterministicAnswer(question)}\n\nNo API key is set for ${provider}.`, sources };
  }

  const context = await fetchContext(sources);
  const prompt = buildPrompt(question, context);
  const text = provider === "gemini" ? await callGemini(model, apiKey, prompt) : await callOpenAi(model, apiKey, prompt);
  return { text, sources: context };
}

function render() {
  $("kbCount").textContent = formatNumber(state.manifest.totals.kbs);
  $("noteCount").textContent = formatNumber(state.manifest.totals.notes);
  $("edgeCount").textContent = formatNumber(state.manifest.totals.graphEdges);
  $("nodeCount").textContent = formatNumber(state.manifest.totals.graphNodes);
  $("repoLink").href = state.manifest.repo.url;

  $("kbList").replaceChildren(
    ...state.manifest.kbs.map((kb) => {
      const item = document.createElement("article");
      item.className = "kb-item";
      item.innerHTML = `<h2>${kb.title}</h2><div class="kb-meta"><span>${formatNumber(
        kb.noteCount,
      )} notes</span><span>${formatNumber(kb.graph.nodes)} nodes</span><span>${formatNumber(
        kb.graph.edges,
      )} edges</span></div>`;
      return item;
    }),
  );

  addMessage(
    "assistant",
    `Loaded ${formatNumber(state.manifest.totals.notes)} notes across ${state.manifest.totals.kbs} KBs. Basic checks: "how many KBs are there in the db" and "how many notes are there in Focusopia KB".`,
  );
}

async function init() {
  const [manifest, search] = await Promise.all([
    fetch("/data/kb-index.json").then((response) => response.json()),
    fetch("/data/search-index.json").then((response) => response.json()),
  ]);
  state.manifest = manifest;
  state.search = search;
  $("apiKey").value = localStorage.getItem("focusopiaKbApiKey") || "";
  $("provider").addEventListener("change", () => {
    $("model").value = $("provider").value === "openai" ? "gpt-5.5" : "gemini-2.5-flash";
  });
  $("apiKey").addEventListener("change", () => localStorage.setItem("focusopiaKbApiKey", $("apiKey").value));
  $("chatForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const question = $("question").value.trim();
    if (!question) return;
    $("question").value = "";
    addMessage("user", question);
    const button = event.submitter;
    button.disabled = true;
    try {
      const result = await answer(question);
      addMessage("assistant", result.text, result.sources);
    } catch (error) {
      addMessage("error", error instanceof Error ? error.message : String(error));
    } finally {
      button.disabled = false;
      $("question").focus();
    }
  });
  render();
}

init().catch((error) => {
  addMessage("error", error instanceof Error ? error.message : String(error));
});
