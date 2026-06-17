---
source_original_title: "From Noisy Data to Hierarchical Control: A Model-Order-Reduction Framework"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "hierarchical-model-reduction-5add6350"
source_nickname: "Hierarchical Model Reduction"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1727
focusopia_cluster_tags:
  - focusopia/cluster/hierarchical-model-reduction-1727
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/hierarchical-model-reduction-1727
---

# Hierarchical Model Reduction

## Source Metadata
```json
{
  "topic_slug": "program-synthesis-symbolic-reasoning-and-arc-style-problem-solving",
  "topic_title": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 110,
  "title": "From Noisy Data to Hierarchical Control: A Model-Order-Reduction Framework",
  "url": "http://arxiv.org/abs/2603.25057v1",
  "canonical_url": "http://arxiv.org/abs/2603.25057",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "source_parser_type": "arxiv-atom",
  "author": "Behrad Samari, Henrik Sandberg, Karl H. Johansson, Abolfazl Lavaei",
  "site_name": "arXiv",
  "published_at": "2026-03-26T05:49:16.000Z",
  "updated_at": "2026-03-26T05:49:16.000Z",
  "observed_at": "2026-05-07T02:24:13.126Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-03-26T05:49:16.000Z",
    "previousUpdatedAt": "2026-03-26T05:49:16.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Program synthesis, symbolic reasoning, and ARC-style problem solving. Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks. This paper develops a direct data-driven framework for co…

## Metadata Text
From Noisy Data to Hierarchical Control: A Model-Order-Reduction Framework This paper develops a direct data-driven framework for constructing reduced-order models (ROMs) of discrete-time linear dynamical systems with unknown dynamics and process disturbances. The proposed scheme enables controller synthesis on the ROM and its refinement to the original system by an interface function designed using noisy data. To achieve this, the notion of simulation functions (SFs) is employed to establish a formal relation between the original system and its ROM, yielding a quantitative bound on the mismatch between their output trajectories. To construct such relations and interface functions, we rely on data collected from the unknown system. In particular, using noise-corrupted input-state data gathered along a single trajectory of the system, and without identifying the original dynamics, we propose data-dependent conditions, cast as a semidefinite program, for the simultaneous construction of ROMs, SFs, and interface functions. Through a case study, we demonstrate that data-driven controller synthesis on the ROM, combined with controller refinement via the interface function, enables the enforcement of complex specifications beyond stability. Authors: Behrad Samari, Henrik Sandberg, Karl H. Johansson, Abolfazl Lavaei. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.

## Source Text
From Noisy Data to Hierarchical Control: A Model-Order-Reduction Framework This paper develops a direct data-driven framework for constructing reduced-order models (ROMs) of discrete-time linear dynamical systems with unknown dynamics and process disturbances. The proposed scheme enables controller synthesis on the ROM and its refinement to the original system by an interface function designed using noisy data. To achieve this, the notion of simulation functions (SFs) is employed to establish a formal relation between the original system and its ROM, yielding a quantitative bound on the mismatch between their output trajectories. To construct such relations and interface functions, we rely on data collected from the unknown system. In particular, using noise-corrupted input-state data gathered along a single trajectory of the system, and without identifying the original dynamics, we propose data-dependent conditions, cast as a semidefinite program, for the simultaneous construction of ROMs, SFs, and interface functions. Through a case study, we demonstrate that data-driven controller synthesis on the ROM, combined with controller refinement via the interface function, enables the enforcement of complex specifications beyond stability. Authors: Behrad Samari, Henrik Sandberg, Karl H. Johansson, Abolfazl Lavaei. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.
