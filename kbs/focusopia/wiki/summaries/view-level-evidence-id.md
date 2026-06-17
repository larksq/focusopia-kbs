---
doc_type: short
full_text: sources/view-level-evidence-id.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2211
focusopia_cluster_tags:
  - focusopia/cluster/view-level-evidence-id-2211
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/view-level-evidence-id-2211
---

# View-Level Evidence ID

## Overview
This document introduces a benchmark for **view-level visual evidence identification** in multi-view multimodal large language models (MLLMs) applied to autonomous driving. The central question is not just whether a model answers correctly, but whether it can identify **which camera view actually supports the answer**.

## Main Contribution
The paper argues that answer accuracy alone is insufficient for evaluating [[concepts/grounding]] in multi-view driving scenes. A model can produce a plausible response while relying on the wrong view, so the benchmark separates **evidence selection** from **answer generation**.

## Benchmark Design
The proposed benchmark uses:
- **Six synchronized NuScenes camera views**
- A natural-language question about the scene
- A task requiring the model to identify the **supporting camera view** and then answer the question

The dataset contains:
- **122 conflict-centric question-answer pairs**
- **73 scenes**
- Question types including **causality**, **counterfactual reasoning**, and **intent prediction**

## Evidence Labeling
View labels are produced through an **automatic conflict-mining pipeline** and then **manually verified** by annotators. This helps ensure that the benchmark focuses on questions where evidence source matters and where multiple views could appear plausible.

## Evaluation Settings
The benchmark evaluates models in three settings:
1. **Camera-view selection** — identify the correct view only
2. **Oracle QA** — answer the question given the gold view
3. **Joint prediction** — select a view and answer in one pass

## Answer Evaluation
The benchmark supports both:
- **Multiple-choice answers**, scored with exact match
- **Free-form answers**, scored with an LLM judge

This dual evaluation captures both structured and open-ended reasoning behavior.

## Key Insight
The benchmark exposes a failure mode common in [[concepts/multimodal-reasoning]] and [[concepts/autonomous-driving-ai]]: a model may appear correct at the surface level while grounding its answer in the wrong visual source. By separating source identification from response correctness, the work provides a more diagnostic evaluation of [[concepts/visual-grounding]].

## Why It Matters
This benchmark is useful for research on:
- [[concepts/multi-view-mlm]] evaluation
- trustworthy perception in autonomous driving
- evidence-based multimodal reasoning
- robustness of model grounding under visually ambiguous scenes

## Takeaway
The paper's main value is methodological: it shifts evaluation from "Did the model answer correctly?" to "Did the model answer using the right evidence?"

## Related Concepts
- [[concepts/evidence-source-identification]]
- [[concepts/view-level-visual-grounding]]
- [[concepts/multimodal-benchmarking]]
- [[concepts/vision-language-models]]
- [[concepts/counterfactual-reasoning]]
- [[concepts/traffic-intention-prediction]]
- [[concepts/egocentric-vision]]
