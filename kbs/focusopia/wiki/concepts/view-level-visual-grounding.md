---
sources: [summaries/view-level-evidence-id.md]
brief: Identifying which view supports an answer in multi-view vision tasks.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2104
focusopia_cluster_tags:
  - focusopia/cluster/view-level-visual-grounding-2104
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/view-level-visual-grounding-2104
---

# View-Level Visual Grounding

View-level visual grounding is the ability of a multimodal model to identify **which specific camera view or visual source** supports its answer in a multi-view scene. In autonomous driving, this matters because multiple synchronized views may contain overlapping or conflicting cues, and a model can answer correctly while relying on the wrong source.

## Why it matters
Traditional evaluation often checks only answer accuracy. That misses a crucial failure mode: a model may produce a plausible answer without grounding it in the correct view. View-level visual grounding makes the evidence source explicit, which is important for [[concepts/grounding]], [[concepts/visual-grounding]], and trustworthy [[concepts/autonomous-driving-ai]] systems.

## Core idea
The concept separates two tasks:
1. **Evidence-source identification** — choose the correct camera view.
2. **Answer generation** — respond to the question using that view.

This separation reveals whether a model is actually reasoning from the right visual evidence, rather than merely producing a plausible output.

## Evidence from the source
The summary page [[summaries/view-level-evidence-id]] describes a benchmark built around this idea. It uses:
- six synchronized NuScenes camera views,
- conflict-centric questions where multiple views may seem plausible,
- view labels verified after an automatic conflict-mining pipeline,
- evaluation settings for camera-view selection, oracle QA, and joint prediction.

The benchmark includes questions about:
- causality,
- counterfactual reasoning,
- intent prediction.

## What this concept captures
View-level visual grounding is especially relevant when:
- the same scene is visible from multiple viewpoints,
- one view contains the true evidence while another is misleading,
- the model must identify not just *what* happened, but *where the evidence came from*.

## Related concepts
- [[concepts/grounding]]
- [[concepts/visual-grounding]]
- [[concepts/multimodal-reasoning]]
- [[concepts/autonomous-driving-ai]]
- [[summaries/view-level-evidence-id]]

## Practical implication
A model that is strong at answer accuracy may still be weak at view-level grounding. For safety-critical domains like autonomous driving, this distinction is essential because incorrect evidence selection can hide brittle reasoning even when final answers look correct.