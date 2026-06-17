---
source_original_title: "A2DEPT: Large Language Model-Driven Automated Algorithm Design via Evolutionary Program Trees"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "a2dept-program-trees-296e6a29"
source_nickname: "A2DEPT Program Trees"
doc_type: short
full_text: sources/a2dept-program-trees-296e6a29.md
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

# A2DEPT Program Trees

## Overview
A2DEPT proposes a way to use [[concepts/large-language-models|LLMs]] as system-level algorithm designers rather than only component generators. The paper targets heuristic design for combinatorial optimization problems and argues that fixed algorithm templates limit expressiveness. Instead, A2DEPT searches over complete programs with a tree-structured evolutionary process.

## Main idea
Traditional LLM-based automated heuristic design often constrains outputs to predefined algorithm skeletons so that candidates remain executable. A2DEPT relaxes that restriction by representing candidate solvers as evolutionary program trees. This lets the search explore richer algorithmic structures and supports iterative refinement of entire programs rather than just local parameter or component tuning.

## Method
Key elements of the approach include:

- **Tree-structured evolutionary search**: candidate algorithms evolve through a program tree representation.
- **Hybrid selection**: multiple selection signals are combined to choose promising candidates.
- **Hierarchical operators**: the search operates at different structural levels to modify and refine algorithms.
- **Program-maintenance loop**: a lightweight repair mechanism checks executability and performs feedback-driven fixes when generation introduces errors.

Together, these pieces aim to make open-ended solver synthesis practical while preserving runnable code.

## Findings
The paper reports that A2DEPT outperforms representative LLM-based baselines on both standard and highly constrained benchmarks. On standard benchmarks, it reduces the mean normalized optimality gap by **9.8%** relative to the strongest competing automated heuristic design baseline.

## Why it matters
A2DEPT is relevant to [[concepts/program-synthesis|program synthesis]] and [[concepts/symbolic-reasoning|symbolic reasoning]] because it shifts the role of the LLM from producing isolated ideas to shaping full executable systems. That makes it a useful example of:

- open-ended algorithm generation
- evolutionary search over program structures
- repair loops for maintaining correctness
- LLMs as architectural search agents

## Related themes
This work connects to broader questions about how abstractions can be discovered or induced in difficult reasoning tasks, especially where solving requires both search and symbolic structure. It also relates to [[concepts/arc-style-problem-solving|ARC-style problem solving]] in the sense that both domains benefit from compositional, adaptable representations rather than rigid templates.

## Takeaway
A2DEPT shows that evolutionary search plus LLM-guided repair can push automated heuristic design beyond fixed algorithm templates toward full solver synthesis.

## Related Concepts
- [[concepts/evolutionary-program-search]]
- [[concepts/program-repair-loops]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/program-induction]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/template-based-code-generation]]
- [[concepts/closed-loop-ai-optimization]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/exploration-exploitation-tradeoff]]
- [[concepts/combinatorial-generalization]]
- [[concepts/natural-language-to-code-workflows]]
- [[concepts/coverage-guided-synthesis]]
