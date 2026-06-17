---
source_original_title: "The ARC of Progress towards AGI: A Living Survey of Abstraction and Reasoning"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "arc-abstraction-atlas-a0cfa409"
source_nickname: "ARC Abstraction Atlas"
doc_type: short
full_text: sources/arc-abstraction-atlas-a0cfa409.md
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

# ARC Abstraction Atlas

## Overview
This survey analyzes **82 ARC-style approaches** across three benchmark versions and the ARC Prize 2024–2025 competitions. Its main purpose is to map progress toward AGI through the lens of **abstraction**, **compositional reasoning**, and **program synthesis**.

## Key Findings
- **Performance drops across benchmark versions are consistent across paradigms**.
  - Program synthesis, neuro-symbolic systems, and neural approaches all show roughly **2–3× degradation** from ARC-AGI-1 to ARC-AGI-2.
  - This suggests a shared bottleneck in **compositional generalization** rather than a failure of one specific modeling paradigm.
- **Top-end scores improved, but generalization remains fragile**.
  - Reported performance reaches **93.0% on ARC-AGI-1** with Opus 4.6.
  - Performance falls to **68.8% on ARC-AGI-2** and **13% on ARC-AGI-3**.
  - Humans remain near-perfect across all versions, emphasizing the gap between current systems and human abstraction ability.
- **Costs dropped sharply, but partly due to less parallelism**.
  - The survey reports a **390× cost reduction in one year**, from o3’s $4,500/task to GPT-5.2’s $12/task.
  - The authors note that this reduction is largely tied to reduced **test-time parallelism**, not purely better reasoning efficiency.
- **Model scale is not the whole story**.
  - Trillion-scale models vary widely in both score and cost.
  - Smaller Kaggle-constrained systems in the **660M–8B** range can still be competitive, supporting Chollet’s view of intelligence as **skill-acquisition efficiency** rather than raw scale alone.
- **Test-time adaptation matters**.
  - Systems with refinement loops and iterative adaptation perform better.
  - However, **interactive learning** and robust **compositional reasoning** remain unsolved.
- **Data generation is still doing much of the work**.
  - ARC Prize 2025 winners reportedly needed **hundreds of thousands of synthetic examples** to reach **24% on ARC-AGI-2**.
  - This suggests reasoning performance is still heavily **knowledge-bound**.

## Conceptual Themes
This document is especially relevant to the following cross-cutting topics:
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/compositional-generalization]]
- [[concepts/neuro-symbolic-ai]]
- [[concepts/test-time-adaptation]]
- [[concepts/abstraction-learning]]
- [[concepts/arc-agi]]

## Why It Matters
The survey frames ARC as a stress test for AGI-like reasoning. Its central message is that progress on benchmark scores does not yet imply robust abstraction: across very different approaches, systems still struggle when tasks require **transfer, abstraction reuse, and structured generalization**.

## Takeaway
The field has made measurable gains in speed, cost, and peak benchmark performance, but the core challenge remains unchanged: building systems that can **learn abstractions efficiently and reuse them across novel reasoning problems**.


## Related Concepts
- [[concepts/deductive-program-synthesis]]
- [[concepts/abstraction-refinement]]
- [[concepts/search-amortization]]
- [[concepts/self-improving-search-loops]]
- [[concepts/knowledge-transfer-methods]]
- [[concepts/emergent-search]]
- [[concepts/heterogeneous-optimization]]
- [[concepts/hindsight-learning]]
- [[concepts/llm-guided-algorithm-design]]
- [[concepts/negative-tests]]
- [[concepts/open-ended-optimization]]
- [[concepts/specification-completeness]]
- [[concepts/vision-language-abstraction]]
