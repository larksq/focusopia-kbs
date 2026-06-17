---
source_original_title: "TopoLS: Lattice Surgery Compilation via Topological Program Transformations"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "topols-lattice-surgery-ddbd9416"
source_nickname: "TopoLS Lattice Surgery"
doc_type: short
full_text: sources/topols-lattice-surgery-ddbd9416.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2245
focusopia_cluster_tags:
  - focusopia/cluster/threshold-logic-2245
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/threshold-logic-2220
  - focusopia/cluster/threshold-logic-2245
---

# TopoLS Lattice Surgery

## Summary
TopoLS is a topology-centric compiler for fault-tolerant quantum computing that targets **lattice surgery** in surface-code architectures. Instead of compiling directly from gate sequences, it uses **ZX diagrams** as an intermediate representation and applies semantic-preserving topological transformations to produce more efficient spacetime layouts.

## Main idea
The paper argues that circuit-centric compilers leave optimization opportunities on the table because lattice surgery is naturally a **geometric / topological** problem. TopoLS addresses this by reformulating compilation as a program transformation and embedding problem over 3D space-time.

## Key components
- **ZX-diagram intermediate representation** to expose topological structure
- **Semantic-preserving transformations** such as spider fusion
- **Topology-aware slicing** to simplify and restructure layouts
- **Monte Carlo Tree Search (MCTS)** for synthesis of pipe-diagram embeddings
- Joint optimization of **placement** and **routing** in 3D space-time
- **Topology-aware partitioning** to scale to larger circuits by bounding subproblems and restricting routing frontiers

## Findings
Across benchmarks, TopoLS reports:
- an average **46% reduction in space-time volume** versus prior circuit-centric compilers
- improvements ranging from **25% to 90%**
- strong scalability on larger benchmark families
- better practicality than **SAT-based formulations**, which become intractable at larger sizes

## Why it matters
TopoLS shows that treating compilation as a **topological program transformation** problem can unlock substantial resource savings for quantum error-corrected execution. Its integration into the **TQEC** ecosystem also suggests it is intended for downstream simulation and resource-estimation workflows, not just isolated compilation experiments.

## Related themes
This document connects to concepts such as [[concepts/symbolic-reasoning]], [[concepts/program-synthesis]], [[compositional optimization]], and [[search-based synthesis]], especially where structure-aware representations improve downstream solving and compilation.

## Related Concepts
- [[concepts/hierarchical-program-representations]]
- [[concepts/tree-of-thoughts-search]]
- [[concepts/formal-scientific-discovery]]
- [[concepts/lean-verified-search]]
- [[concepts/program-repair]]
- [[concepts/self-improving-systems]]
- [[concepts/verification-artifact-reuse]]
