---
source_original_title: "Intent-aligned Formal Specification Synthesis via Traceable Refinement"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "traceable-refinement-synthesis-95e736fd"
source_nickname: "Traceable Refinement Synthesis"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1860
focusopia_cluster_tags:
  - focusopia/cluster/traceable-refinement-synthesis-1860
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/traceable-refinement-synthesis-1860
---

# Traceable Refinement Synthesis

## Source Metadata
```json
{
  "topic_slug": "program-synthesis-symbolic-reasoning-and-arc-style-problem-solving",
  "topic_title": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 74,
  "title": "Intent-aligned Formal Specification Synthesis via Traceable Refinement",
  "url": "http://arxiv.org/abs/2604.10392v1",
  "canonical_url": "http://arxiv.org/abs/2604.10392",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "source_parser_type": "arxiv-atom",
  "author": "Zhe Ye, Aidan Z. H. Yang, Huangyuan Su, Zhenyu Liao, Samuel Tenka, Zhizhen Qin, Udaya Ghai, Dawn Song, Soonho Kong",
  "site_name": "arXiv",
  "published_at": "2026-04-12T00:52:27.000Z",
  "updated_at": "2026-04-12T00:52:27.000Z",
  "observed_at": "2026-05-07T02:24:13.126Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-04-12T00:52:27.000Z",
    "previousUpdatedAt": "2026-04-12T00:52:27.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Program synthesis, symbolic reasoning, and ARC-style problem solving. Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks. Large language models are increasingly used to generate c…

## Metadata Text
Intent-aligned Formal Specification Synthesis via Traceable Refinement Large language models are increasingly used to generate code from natural language, but ensuring correctness remains challenging. Formal verification offers a principled way to obtain such guarantees by proving that a program satisfies a formal specification. However, specifications are frequently missing in real-world codebases, and writing high-quality specifications remains expensive and expertise-intensive. We present VeriSpecGen, a traceable refinement framework that synthesizes intent-aligned specifications in Lean through requirement-level attribution and localized repair. VeriSpecGen decomposes natural language into atomic requirements and generates requirement-targeted tests with explicit traceability maps to validate generated specifications. When validation fails, traceability maps attribute failures to specific requirements, enabling targeted clause-level repairs. VeriSpecGen achieve 86.6% on VERINA SpecGen task using Claude Opus 4.5, improving over baselines by up to 31.8 points across different model families and scales. Beyond inference-time gains, we generate 343K training examples from VeriSpecGen refinement trajectories and demonstrate that training on these trajectories substantially improves specification synthesis by 62-106% relative and transfers gains to general reasoning abilities. Authors: Zhe Ye, Aidan Z. H. Yang, Huangyuan Su, Zhenyu Liao, Samuel Tenka, Zhizhen Qin, Udaya Ghai, Dawn Song, Soonho Kong. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.

## Source Text
Intent-aligned Formal Specification Synthesis via Traceable Refinement Large language models are increasingly used to generate code from natural language, but ensuring correctness remains challenging. Formal verification offers a principled way to obtain such guarantees by proving that a program satisfies a formal specification. However, specifications are frequently missing in real-world codebases, and writing high-quality specifications remains expensive and expertise-intensive. We present VeriSpecGen, a traceable refinement framework that synthesizes intent-aligned specifications in Lean through requirement-level attribution and localized repair. VeriSpecGen decomposes natural language into atomic requirements and generates requirement-targeted tests with explicit traceability maps to validate generated specifications. When validation fails, traceability maps attribute failures to specific requirements, enabling targeted clause-level repairs. VeriSpecGen achieve 86.6% on VERINA SpecGen task using Claude Opus 4.5, improving over baselines by up to 31.8 points across different model families and scales. Beyond inference-time gains, we generate 343K training examples from VeriSpecGen refinement trajectories and demonstrate that training on these trajectories substantially improves specification synthesis by 62-106% relative and transfers gains to general reasoning abilities. Authors: Zhe Ye, Aidan Z. H. Yang, Huangyuan Su, Zhenyu Liao, Samuel Tenka, Zhizhen Qin, Udaya Ghai, Dawn Song, Soonho Kong. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.
