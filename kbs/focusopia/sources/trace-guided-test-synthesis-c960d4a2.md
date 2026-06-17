---
source_original_title: "Trace-Guided Synthesis of Effectful Test Generators"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "trace-guided-test-synthesis-c960d4a2"
source_nickname: "Trace-Guided Test Synthesis"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1859
focusopia_cluster_tags:
  - focusopia/cluster/trace-guided-test-synthesis-1859
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/trace-guided-test-synthesis-1859
---

# Trace-Guided Test Synthesis

## Source Metadata
```json
{
  "topic_slug": "program-synthesis-symbolic-reasoning-and-arc-style-problem-solving",
  "topic_title": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 92,
  "title": "Trace-Guided Synthesis of Effectful Test Generators",
  "url": "http://arxiv.org/abs/2604.04345v1",
  "canonical_url": "http://arxiv.org/abs/2604.04345",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "source_parser_type": "arxiv-atom",
  "author": "Zhe Zhou, Ankush Desai, Benjamin Delaware, Suresh Jagannathan",
  "site_name": "arXiv",
  "published_at": "2026-04-06T01:38:25.000Z",
  "updated_at": "2026-04-06T01:38:25.000Z",
  "observed_at": "2026-05-07T02:24:13.126Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-04-06T01:38:25.000Z",
    "previousUpdatedAt": "2026-04-06T01:38:25.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Program synthesis, symbolic reasoning, and ARC-style problem solving. Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks. Several recently proposed program logics have incorporate…

## Metadata Text
Trace-Guided Synthesis of Effectful Test Generators Several recently proposed program logics have incorporated notions of underapproximation into their design, enabling them to reason about
 reachability rather than safety. In this paper, we explore how similar ideas can be integrated into an expressive type and effect system. We
 use the resulting underapproximate type specifications to guide the synthesis of test generators that probe the behavior of effectful
 black-box systems. A key novelty of our type language is its ability to capture underapproximate behaviors of effectful operations using
 symbolic traces that expose latent data and control dependencies, constraints that must be preserved by the test sequences the generator
 outputs. We implement this approach in a tool called Clouseau, and evaluate it on a diverse range of applications by integrating Clouseau's
 synthesized generators into property-based testing frameworks like QCheck and model-checking tools like P. In both settings, the generators
 synthesized by Clouseau are significantly more effective than the default testing strategy, and are competitive with state-of-the-art,
 handwritten solutions. Authors: Zhe Zhou, Ankush Desai, Benjamin Delaware, Suresh Jagannathan. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.

## Source Text
Trace-Guided Synthesis of Effectful Test Generators Several recently proposed program logics have incorporated notions of underapproximation into their design, enabling them to reason about
 reachability rather than safety. In this paper, we explore how similar ideas can be integrated into an expressive type and effect system. We
 use the resulting underapproximate type specifications to guide the synthesis of test generators that probe the behavior of effectful
 black-box systems. A key novelty of our type language is its ability to capture underapproximate behaviors of effectful operations using
 symbolic traces that expose latent data and control dependencies, constraints that must be preserved by the test sequences the generator
 outputs. We implement this approach in a tool called Clouseau, and evaluate it on a diverse range of applications by integrating Clouseau's
 synthesized generators into property-based testing frameworks like QCheck and model-checking tools like P. In both settings, the generators
 synthesized by Clouseau are significantly more effective than the default testing strategy, and are competitive with state-of-the-art,
 handwritten solutions. Authors: Zhe Zhou, Ankush Desai, Benjamin Delaware, Suresh Jagannathan. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.
