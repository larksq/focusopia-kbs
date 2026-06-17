---
sources: [summaries/ens-cgp-geometry-447a6b49.md, summaries/value-driven-drafting-memory-1f2ce03b.md]
brief: Goal-conditioned retrieval that prioritizes memories by expected downstream utility.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Value-Driven Memory Retrieval

## Overview
Value-driven memory retrieval is a selection strategy that chooses past experiences according to their **expected usefulness for the current objective**, rather than relying only on recency or surface similarity. The central idea is to retrieve memories, examples, or experiences that are most likely to improve the next action in a multi-stage workflow.

This concept appears in [[summaries/value-driven-drafting-memory-1f2ce03b]], where it is used inside **EvoKernel** to support cold-start kernel synthesis and iterative optimization on data-scarce NPU hardware. A closely related retrieval pattern also appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0667__instructive-code-retriever-learn-from-large-language-model-s-feedback-for-code-i]], which shows how learned retrieval can use structural signals and LLM feedback to improve example selection for code intelligence tasks.

## Core idea
Traditional memory retrieval often asks: *Which past item looks most similar to the current query?*  
Value-driven retrieval asks instead: *Which past item is most valuable for achieving the current goal?*

That value can depend on the stage of the task:
- during **drafting**, memories that help produce a feasible first solution are preferred;
- during **refinement**, memories that improve performance or correctness are preferred;
- during **retrieval for in-context learning**, demonstrations that best support the model’s current inference are preferred;
- across tasks, memories that transfer reusable structure are preferred.

In other words, retrieval is **goal-conditioned** and often **stage-aware**.

## Key characteristics
- **Utility-oriented selection**: favors experiences with the highest expected contribution to success.
- **Stage-specific ranking**: different phases of a pipeline can use different value estimates.
- **Learning-based prioritization**: value is estimated from experience, feedback, or reward signals rather than hand-coded rules.
- **Supports iterative refinement**: the memory system can evolve as the solution improves.
- **Enables transfer**: useful patterns can be shared from simpler tasks to harder ones.
- **Can be retrieval-model-based**: the retriever itself may be trained to recognize what examples are actually helpful, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0667__instructive-code-retriever-learn-from-large-language-model-s-feedback-for-code-i]].

## In the source documents
In the EvoKernel paper, value-driven memory retrieval is implemented through **stage-specific Q-values** that prioritize memories based on their usefulness for the current synthesis step. This allows the system to:

- bootstrap an initial kernel draft under scarce data conditions;
- refine the draft through repeated improvement cycles;
- reuse useful experiences across related synthesis tasks.

In the Instructive Code Retriever paper, the same broader philosophy appears in a retrieval setting for code intelligence: the system learns to choose demonstrations that are semantically and structurally aligned with the query, using a **tree-based loss** and **LLM feedback** to improve the quality of retrieved examples. This is not identical to Q-value-based memory selection, but it reflects the same principle that retrieval should optimize downstream utility rather than match only on textual similarity.

Together, these papers show two complementary forms of value-driven retrieval:
1. **memory retrieval for action selection** in iterative synthesis pipelines;
2. **example retrieval for in-context learning** in code intelligence tasks.

Both are instances of [[concepts/memory-based-reasoning]] applied to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]], with the retrieval policy explicitly optimized for downstream task performance.

## Why it matters
Value-driven memory retrieval is useful when the system must operate with limited supervision, long-horizon feedback, or multiple phases of problem solving. It is especially relevant for:

- [[concepts/compositional-reasoning]];
- [[concepts/abstraction-learning]];
- [[concepts/dsl-growth]];
- [[concepts/symbolic-plus-llm-hybrids]];
- [[concepts/arc-style-problem-solving]].

The broader implication is that memory systems can be designed not just to *remember*, but to **choose what matters most for progress**. In modern hybrid systems, that same principle also applies to retrieval-augmented prompting: the best demonstrations are not merely similar, but strategically useful for the current inference step.

## Related patterns
Value-driven memory retrieval overlaps with several adjacent ideas:
- **reward-shaped retrieval**, where utility is estimated from performance feedback;
- **stage-aware retrieval**, where different phases use different memory policies;
- **retrieval-augmented in-context learning**, where example selection determines model behavior;
- **learned retrievers for code intelligence**, where structural and semantic signals guide demonstration choice.

## Related pages
- [[summaries/value-driven-drafting-memory-1f2ce03b]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0667__instructive-code-retriever-learn-from-large-language-model-s-feedback-for-code-i]]
- [[concepts/program-synthesis]]
- [[concepts/memory-based-reasoning]]
- [[concepts/symbolic-reasoning]]
- [[concepts/compositional-reasoning]]
- [[concepts/in-context-learning]]