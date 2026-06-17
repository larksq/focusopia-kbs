---
source_original_title: "Synthesizing Trajectory Queries from Examples"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "trajectory-query-synthesis-6263de42"
source_nickname: "Trajectory Query Synthesis"
doc_type: short
full_text: sources/trajectory-query-synthesis-6263de42.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Trajectory Query Synthesis

## Overview
This paper introduces **Quivr**, a framework for synthesizing **trajectory queries** from examples. The core problem is that data scientists often need programs to filter or analyze model predictions such as object detections and trajectories in video, but these queries are hard to write by hand because they contain **real-valued parameters** that require tedious tuning.

## Main contribution
Quivr turns example-based query specification into a synthesis problem and adds two key optimizations:

- **Parameter-space pruning** to reduce the number of candidate programs or parameter settings that must be explored.
- A **quantitative semantics** that supports more efficient evaluation during synthesis.

Together, these ideas make it possible to synthesize accurate queries over noisy, real-world trajectory data more efficiently than naive search.

## Key ideas
- **Example-driven program synthesis**: users provide examples of desired behavior instead of writing the full query.
- **Trajectory query language**: the target programs operate over motion-related data and detection outputs.
- **Real-valued parameter synthesis**: rather than only choosing symbolic structure, the system must also infer numeric thresholds and other tunable values.
- **Efficient search**: pruning and semantic shortcuts substantially reduce synthesis time.

## Findings
The paper evaluates Quivr on **17 benchmark tasks**, including tasks adapted from prior work.

Reported outcomes:
- Quivr can synthesize **accurate queries** across the benchmark.
- The proposed optimizations **significantly reduce synthesis time**.

## Relevance to broader themes
This work fits into [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/example-based-synthesis]] because it uses examples to recover structured programs with both symbolic structure and numeric parameters. It is also related to [[concepts/compositional-reasoning]] and [[concepts/abstraction-learning]] in the sense that effective synthesis depends on the system discovering compact, reusable query structure.

## Takeaway
Quivr shows that example-based synthesis can be practical for real-world trajectory analysis when the system combines structured search with smarter handling of numeric parameters.

## Related Concepts
- [[concepts/quantitative-semantics]]
- [[concepts/parameter-space-pruning]]
- [[concepts/permutation-invariant-example-modeling]]
- [[concepts/divide-and-conquer-synthesis]]
- [[concepts/recursive-symbolic-synthesis]]
- [[concepts/language-grounded-program-synthesis]]
