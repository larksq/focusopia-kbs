---
source_original_title: "PLLM: Pseudo-Labeling Large Language Models for CAD Program Synthesis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "pllm-cad-synthesis-9d6940fa"
source_nickname: "PLLM CAD Synthesis"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1797
focusopia_cluster_tags:
  - focusopia/cluster/pllm-cad-synthesis-1797
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/pllm-cad-synthesis-1797
---

# PLLM CAD Synthesis

## Source Metadata
```json
{
  "topic_slug": "program-synthesis-symbolic-reasoning-and-arc-style-problem-solving",
  "topic_title": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 186,
  "title": "PLLM: Pseudo-Labeling Large Language Models for CAD Program Synthesis",
  "url": "http://arxiv.org/abs/2602.12561v1",
  "canonical_url": "http://arxiv.org/abs/2602.12561",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "source_parser_type": "arxiv-atom",
  "author": "Yuanbo Li, Dule Shu, Yanying Chen, Matt Klenk, Daniel Ritchie",
  "site_name": "arXiv",
  "published_at": "2026-02-13T03:20:19.000Z",
  "updated_at": "2026-02-13T03:20:19.000Z",
  "observed_at": "2026-05-07T02:24:13.126Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-02-13T03:20:19.000Z",
    "previousUpdatedAt": "2026-02-13T03:20:19.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Program synthesis, symbolic reasoning, and ARC-style problem solving. Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks. Recovering Computer-Aided Design (CAD) programs from 3D g…

## Metadata Text
PLLM: Pseudo-Labeling Large Language Models for CAD Program Synthesis Recovering Computer-Aided Design (CAD) programs from 3D geometries is a widely studied problem. Recent advances in large language models (LLMs) have enabled progress in CAD program synthesis, but existing methods rely on supervised training with paired shape-program data, which is often unavailable. We introduce PLLM, a self-training framework for CAD program synthesis from unlabeled 3D shapes. Given a pre-trained CAD-capable LLM and a shape dataset, PLLM iteratively samples candidate programs, selects high-fidelity executions, and augments programs to construct synthetic program-shape pairs for fine-tuning. We experiment on adapting CAD-Recode from DeepCAD to the unlabeled ABC dataset show consistent improvements in geometric fidelity and program diversity. Authors: Yuanbo Li, Dule Shu, Yanying Chen, Matt Klenk, Daniel Ritchie. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.

## Source Text
PLLM: Pseudo-Labeling Large Language Models for CAD Program Synthesis Recovering Computer-Aided Design (CAD) programs from 3D geometries is a widely studied problem. Recent advances in large language models (LLMs) have enabled progress in CAD program synthesis, but existing methods rely on supervised training with paired shape-program data, which is often unavailable. We introduce PLLM, a self-training framework for CAD program synthesis from unlabeled 3D shapes. Given a pre-trained CAD-capable LLM and a shape dataset, PLLM iteratively samples candidate programs, selects high-fidelity executions, and augments programs to construct synthetic program-shape pairs for fine-tuning. We experiment on adapting CAD-Recode from DeepCAD to the unlabeled ABC dataset show consistent improvements in geometric fidelity and program diversity. Authors: Yuanbo Li, Dule Shu, Yanying Chen, Matt Klenk, Daniel Ritchie. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.
