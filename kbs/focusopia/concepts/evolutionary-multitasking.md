---
sources: [summaries/free-market-algorithm-4ef6527f.md]
brief: Optimization across multiple tasks with shared knowledge transfer.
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

# Evolutionary Multitasking

Evolutionary multitasking is an optimization paradigm that solves multiple tasks in parallel while **transferring useful knowledge** between them. The goal is to improve search efficiency, solution quality, and robustness by reusing structure discovered in one task to help another.

## Core idea
Instead of optimizing each problem separately, evolutionary multitasking assumes that related tasks may share latent structure. A solver can exploit that structure through **knowledge transfer methods** (KTMs), which move information such as useful representations, operators, or solution patterns across tasks.

## Why it matters
This approach can:
- reduce search effort by sharing information across tasks,
- accelerate convergence on difficult problems,
- improve performance when tasks are related but not identical,
- support cross-scenario generalization when transfer strategies adapt well.

## Knowledge transfer methods
KTMs are the mechanism that makes evolutionary multitasking work. They may be:
- **manually designed**, using domain expertise,
- **programmatically searched**, using algorithm search methods,
- **automatically generated**, as explored in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0099__towards-automated-knowledge-transfer-in-evolutionary-multitasking-via-large-lang]].

The source document emphasizes that many existing KTMs are tailored to specific problem settings and often require careful customization. That motivates more general or self-adaptive transfer design.

## Relation to automated solver design
The linked paper proposes **Self-guided Knowledge Transfer Design (SKTD)**, which uses [[concepts/large-language-models]] to generate KTMs automatically. This shows a broader direction for the field: treating transfer strategy design as a synthesis problem rather than a purely manual engineering task.

## Key properties
- **Multi-task setting:** several tasks are optimized together.
- **Shared search process:** tasks can exchange information during optimization.
- **Task similarity matters:** transfer is most effective when tasks share enough structure, but the source paper reports gains across varying similarity levels.
- **Generalization challenge:** the best transfer strategy may differ across scenarios, so adaptive methods are valuable.

## Related concepts
- [[concepts/knowledge-transfer]]
- [[concepts/program-synthesis]]
- [[concepts/algorithm-synthesis]]
- [[concepts/large-language-models]]
- [[concepts/symbolic-reasoning]]

## In the context of this wiki
Evolutionary multitasking is relevant whenever a system must discover reusable structure across a family of problems. In the source document, it serves as the optimization setting in which LLMs are used to automate transfer strategy generation, connecting evolutionary computation with [[concepts/program-synthesis]] and symbolic method construction.

See also: [[summaries/free-market-algorithm-4ef6527f]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0134__self-improving-language-models-for-evolutionary-program-synthesis-a-case-study-o]]