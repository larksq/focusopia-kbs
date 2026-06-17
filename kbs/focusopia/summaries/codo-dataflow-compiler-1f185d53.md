---
source_original_title: "CODO: An Automated Compiler for Comprehensive Dataflow Optimization"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "codo-dataflow-compiler-1f185d53"
source_nickname: "CODO Dataflow Compiler"
doc_type: short
full_text: sources/codo-dataflow-compiler-1f185d53.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# CODO Dataflow Compiler

## Overview
CODO is an automated compiler for generating efficient FPGA dataflow accelerators from large-scale applications. It targets the difficulty of manually building high-performance streaming and pipelined designs, especially when using high-level synthesis (HLS).

## Main contribution
The paper presents a compilation pipeline that:
- detects and removes both coarse-grained and fine-grained [[concepts/dataflow_optimization|dataflow violations]]
- optimizes on-chip and off-chip data movement
- performs automatic scheduling to balance performance and resource usage

## Key ideas
### 1. Automated dataflow correctness handling
CODO systematically identifies dataflow violations that would otherwise prevent efficient accelerator construction. This makes the compiler more robust than manual design workflows.

### 2. Memory and transfer optimization
A major part of the compiler focuses on improving data movement efficiency across on-chip and off-chip boundaries, which is critical for FPGA performance.

### 3. Performance-aware scheduling
CODO automatically schedules computation to generate feasible accelerators with a strong performance-resource trade-off, reflecting a classic compiler optimization problem.

## Reported results
The paper reports strong speedups over state-of-the-art frameworks:
- **1.45× to 4.52×** latency speedups on computation kernels
- **3.7× to 33.8×** speedups on DNN models
- **7.3× average** speedup on CNN models in on-board evaluations
- **2.07× average** speedup on GPT-2 in on-board evaluations

## Why it matters
CODO shows that compiler automation can substantially reduce the manual effort required for FPGA programming while improving runtime performance. It is especially relevant to [[concepts/program-synthesis|program synthesis]] and [[concepts/symbolic-reasoning|symbolic reasoning]] themes in this wiki because it demonstrates structured automation for deriving efficient implementations from high-level descriptions.

## Related themes
- [[concepts/hardware-acceleration]]
- [[concepts/compilers]]
- [[concepts/dataflow_optimization]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]


## Related Concepts
- [[concepts/dataflow_optimization]]
- [[concepts/fpga_acceleration]]
