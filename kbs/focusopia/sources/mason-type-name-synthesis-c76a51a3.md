---
source_original_title: "Mason: Type- and Name-Guided Program Synthesis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "mason-type-name-synthesis-c76a51a3"
source_nickname: "Mason Type-Name Synthesis"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1762
focusopia_cluster_tags:
  - focusopia/cluster/mason-type-name-synthesis-1762
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/mason-type-name-synthesis-1762
---

# Mason Type-Name Synthesis

## Source Metadata
```json
{
  "topic_slug": "program-synthesis-symbolic-reasoning-and-arc-style-problem-solving",
  "topic_title": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 175,
  "title": "Mason: Type- and Name-Guided Program Synthesis",
  "url": "http://arxiv.org/abs/2602.16981v1",
  "canonical_url": "http://arxiv.org/abs/2602.16981",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "source_parser_type": "arxiv-atom",
  "author": "Jasper Geer, Fox Huston, Jeffrey S. Foster",
  "site_name": "arXiv",
  "published_at": "2026-02-19T00:52:49.000Z",
  "updated_at": "2026-02-19T00:52:49.000Z",
  "observed_at": "2026-05-07T02:24:13.126Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-02-19T00:52:49.000Z",
    "previousUpdatedAt": "2026-02-19T00:52:49.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Program synthesis, symbolic reasoning, and ARC-style problem solving. Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks. Object-oriented programs tend to be written using many co…

## Metadata Text
Mason: Type- and Name-Guided Program Synthesis Object-oriented programs tend to be written using many common coding idioms, such as those captured by design patterns. While design patterns are useful, implementing them is often tedious and repetitive, requiring boilerplate code that distracts the programmer from more essential details. In this paper, we introduce Mason, a tool that synthesizes object-oriented programs from partial program pieces, and we apply it to automatically insert design patterns into programs. At the core of Mason is a novel technique we call type- and name-guided synthesis, in which an enumerative solver traverses a partial program to generate typing constraints; discharges constraints via program transformations guided by the names of constrained types and members; and backtracks when a constraint is violated or a candidate program fails unit tests. We also introduce two extensions to Mason: a non-local backtracking heuristic that uses execution traces, and a language of patterns that impose syntactic restrictions on missing names. We evaluate Mason on a suite of benchmarks to which Mason must add various well-known design patterns implemented as a library of program pieces. We find that Mason performs well when very few candidate programs satisfy its typing constraints and that our extensions can improve Mason's performance significantly when this is not the case. We believe that Mason takes an important step forward in synthesizing multi-class object-oriented programs using design patterns. Authors: Jasper Geer, Fox Huston, Jeffrey S. Foster. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.

## Source Text
Mason: Type- and Name-Guided Program Synthesis Object-oriented programs tend to be written using many common coding idioms, such as those captured by design patterns. While design patterns are useful, implementing them is often tedious and repetitive, requiring boilerplate code that distracts the programmer from more essential details. In this paper, we introduce Mason, a tool that synthesizes object-oriented programs from partial program pieces, and we apply it to automatically insert design patterns into programs. At the core of Mason is a novel technique we call type- and name-guided synthesis, in which an enumerative solver traverses a partial program to generate typing constraints; discharges constraints via program transformations guided by the names of constrained types and members; and backtracks when a constraint is violated or a candidate program fails unit tests. We also introduce two extensions to Mason: a non-local backtracking heuristic that uses execution traces, and a language of patterns that impose syntactic restrictions on missing names. We evaluate Mason on a suite of benchmarks to which Mason must add various well-known design patterns implemented as a library of program pieces. We find that Mason performs well when very few candidate programs satisfy its typing constraints and that our extensions can improve Mason's performance significantly when this is not the case. We believe that Mason takes an important step forward in synthesizing multi-class object-oriented programs using design patterns. Authors: Jasper Geer, Fox Huston, Jeffrey S. Foster. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.
