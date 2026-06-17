---
source_original_title: "PLLM: Pseudo-Labeling Large Language Models for CAD Program Synthesis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "pllm-cad-synthesis-9d6940fa"
source_nickname: "PLLM CAD Synthesis"
doc_type: short
full_text: sources/pllm-cad-synthesis-9d6940fa.md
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

# PLLM CAD Synthesis

This paper presents **PLLM**, a self-training framework for **CAD program synthesis** that learns from **unlabeled 3D shapes** rather than requiring paired shape-program supervision. The core idea is to use a pre-trained CAD-capable LLM to generate candidate programs, execute them, keep only high-fidelity results, and turn those executions into synthetic training pairs for further fine-tuning.

## Main contribution

The paper addresses a practical bottleneck in CAD synthesis: high-quality paired data is scarce, but unlabeled geometry is more abundant. PLLM shows that **pseudo-labeling** can effectively bootstrap training data for CAD program generation and improve performance without direct supervision.

## Method overview

PLLM operates as an iterative self-training loop:

1. Start with a pre-trained CAD-oriented LLM.
2. Sample candidate CAD programs for a target 3D shape.
3. Execute the programs and score their geometric fidelity.
4. Select the best matches.
5. Augment the retained programs to form synthetic shape-program pairs.
6. Fine-tune the model on the synthetic dataset.

This makes the system a hybrid of **symbolic execution** and **LLM-based program generation**, with the execution environment acting as a filter for useful pseudo-labels.

## Findings

The authors adapt **CAD-Recode** from **DeepCAD** to the unlabeled **ABC dataset** and report:

- consistent gains in **geometric fidelity**,
- improved **program diversity**,
- better learning from unlabeled data than purely supervised approaches when paired data is unavailable.

## Why it matters

PLLM is relevant to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] because it shows how abstractions and structured programs can be learned from weak or indirect supervision. It also fits the broader pattern of [[concepts/llm-symbolic-hybrids]]: using language models to propose candidates while symbolic execution or validation determines which outputs are retained.

## Key concepts

- **CAD program synthesis**: recovering procedural design programs from geometry.
- **Pseudo-labeling**: using model-generated outputs as training targets.
- **Self-training**: iteratively improving a model using its own filtered predictions.
- **Unlabeled 3D shape data**: a less expensive and more available source than paired supervision.
- **Geometric fidelity**: how well synthesized programs reconstruct target shapes.
- **Program diversity**: encouraging varied valid programs, not just one narrow solution.

## Takeaway

The paper suggests that unlabeled geometric data can be turned into useful supervision through execution-based filtering, making CAD synthesis more scalable and less dependent on curated shape-program datasets.

## Related Concepts
- [[concepts/execution-filtered-pseudo-labeling]]
- [[concepts/unlabeled-data-bootstrapping]]
- [[concepts/neural-symbolic-reasoning]]
- [[concepts/self-improving-systems]]
- [[concepts/program-repair]]
- [[concepts/hierarchical-program-representations]]
- [[concepts/structured-tokenization]]
- [[concepts/tree-of-thoughts-search]]
- [[concepts/formal-scientific-discovery]]
