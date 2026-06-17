---
source_original_title: "PJB: A Reasoning-Aware Benchmark for Person-Job Retrieval"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "pjb-retrieval-benchmark-1b394c96"
source_nickname: "PJB Retrieval Benchmark"
doc_type: short
full_text: sources/pjb-retrieval-benchmark-1b394c96.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# PJB Retrieval Benchmark

## Overview
PJB (Person-Job Benchmark) is a reasoning-aware retrieval benchmark for evaluating person-job matching systems using full job descriptions as queries and full resumes as documents. It is designed to go beyond aggregate leaderboard scores and instead diagnose **where systems fail and why**.

## Main contribution
The paper introduces a benchmark grounded in real recruitment data that covers six industry domains and nearly 200,000 resumes. It adds diagnostic labels for both **domain family** and **reasoning type**, enabling analysis of retrieval performance across different kinds of matching difficulty.

## Key ideas
- **Person-job matching needs reasoning**, not just lexical or semantic similarity.
- Retrieval systems must handle:
  - explicit constraint verification
  - skill-transfer inference
  - job-competency reasoning
- Existing benchmarks do not provide enough diagnostic structure for this task.

## Benchmark design
PJB evaluates retrieval with:
- **Queries:** complete job descriptions
- **Documents:** complete resumes
- **Relevance criterion:** job-competency judgment
- **Annotations:** domain-family labels and reasoning-type labels

This makes it useful as a [[concepts/retrieval-diagnostics]] resource for studying failure modes in matching systems.

## Findings
The diagnostic experiments show that:
- **Performance varies more across industry domains than across module upgrades** for the same model.
- Aggregate scores can be misleading because they hide large domain-specific differences.
- **Reranking** provides stable improvements.
- **Query understanding** does not help in this setting and can even hurt when combined with reranking.

These results suggest that different retrieval modules face fundamentally different bottlenecks, which is relevant to [[concepts/ranking-systems]] and [[concepts/diagnostic-evaluation]].

## Why it matters
PJB is valuable not as another generic benchmark, but as a **capability map** for recruitment retrieval systems. It helps practitioners identify where to invest effort, whether in domain adaptation, reranking, or query processing.

## Useful concept links
- [[concepts/retrieval-diagnostics]]
- [[concepts/ranking-systems]]
- [[concepts/diagnostic-evaluation]]
- [[concepts/domain-shift]]
- [[concepts/retrieval-benchmarks]]

## Related Concepts
- [[concepts/reasoning-aware-benchmarks]]
- [[concepts/evaluation-coverage]]
- [[concepts/data-quality-and-validation]]
- [[concepts/retrieval-generation-evaluation-loops]]
- [[concepts/value-of-information]]
- [[concepts/benchmark-relative-alpha]]
