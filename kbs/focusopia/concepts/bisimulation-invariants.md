---
sources: [summaries/predicate-pushdown-synthesis-d307ca8a.md]
brief: State relationships that prove two programs remain behaviorally aligned.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Bisimulation Invariants

## Concept
A bisimulation invariant is a relation between the internal states of two programs that shows they evolve in lockstep, preserving semantic equivalence even when they process different inputs or take different execution paths. In practice, it is a powerful proof device for reasoning about program transformations, especially when correctness depends on showing that each step of one program can be matched by a corresponding step in another.

## Why it matters
Bisimulation invariants are useful when a transformation changes the structure of a program but must preserve its meaning. Instead of comparing final outputs only, the proof tracks how intermediate states correspond throughout execution. This makes bisimulation especially well suited for:

- semantic program transformations
- stateful computations
- equivalence checking between optimized and original programs
- synthesis systems that need machine-checkable correctness witnesses

## In the source document
In [[summaries/predicate-pushdown-synthesis-d307ca8a]], bisimulation invariants serve as the correctness witness for predicate pushdown over stateful fold-based computations. The paper treats pushdown as a correspondence between two programs that process different subsets of the input data. The bisimulation invariant relates their internal states and shows that the transformed pipeline remains semantically equivalent to the original one.

This is central to the paper’s framework because it supports both:

- **verification**, by proving that a proposed pushdown is sound
- **synthesis**, by guiding the search for optimal pre-filters and residual post-filters

## Key properties
- **State relation:** connects internal states of two programs rather than only their outputs.
- **Step correspondence:** each transition in one program must be matchable in the other.
- **Semantic preservation:** the invariant demonstrates that the transformation does not change meaning.
- **Works with stateful systems:** especially important for folds, accumulators, and pipeline stages with UDFs.

## In predicate pushdown synthesis
For predicate pushdown, the invariant explains why filtering earlier is safe. The original and optimized programs may consume different subsets of data, but the invariant ensures that their states remain aligned in a way that preserves the overall computation. This lets the system derive pushdowns that are not only correct but also optimal under the paper’s formulation.

## Related concepts
- [[concepts/predicate-pushdown]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/data-pipeline-optimization]]
- [[concepts/semantic-program-transformation]]