---
sources: [summaries/autoregressive-synthesis-system-2d35cce9.md, summaries/symbolic-synthesis-limits-97402920.md]
brief: How model outputs recursively shape future training dynamics.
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
  - focusopia/cluster/program-slicing-1983
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Self-Training Dynamics

Self-training dynamics describe how a model changes when its own outputs, or outputs derived from prior model generations, are fed back into training or refinement loops. In this setting, the model is not only learning from external data; it is also learning from its own generated distribution, which can amplify trends, reduce diversity, or drift away from grounded reality if corrective signal is weak.

This concept is central to [[summaries/symbolic-synthesis-limits-97402920]], where recursive self-training is formalized as a discrete-time dynamical system.

## Core idea

Self-training dynamics ask a simple question: what happens when a system repeatedly trains on itself?

In the source document, the answer depends on whether the loop continues to receive **exogenous grounding** from outside the model. If external signal fades, the system becomes a closed loop that increasingly reflects its own prior outputs rather than fresh evidence.

## Key mechanisms

### 1. Closed-loop reinforcement
A model trained on its own outputs can reinforce existing modes and suppress alternatives. Over time, this can make the learned distribution narrower and less varied.

### 2. Loss of grounding
If the model stops receiving enough information from the world, humans, tools, or formal checks, self-training no longer corrects errors. Instead, errors can accumulate and become self-reinforcing.

### 3. Distributional drift
Without persistent external signal, repeated self-updating can shift the model’s output distribution in unstable ways. The source paper describes this as a drift process that resembles a random walk.

## Findings from the source document

The paper argues that recursive self-training under vanishing exogenous signal leads to degenerative dynamics, especially when learning is driven by KL-based density matching. It identifies two failure modes:

- **Entropy decay**: diversity decreases monotonically because finite sampling repeatedly prunes less common possibilities.
- **Variance amplification**: in the absence of grounding, outputs can wander farther from reliable structure over time.

These results are presented as architectural properties of distributional learning on finite samples, not just training bugs.

## Why this matters

Self-training dynamics matter for any system that aims to improve from its own generations, including:

- iterative LLM refinement
- synthetic data loops
- model distillation chains
- autonomous agent self-improvement
- recursive alignment or critique pipelines

If the loop lacks external correction, the system may optimize toward its own errors rather than toward truth or usefulness.

## Relationship to other concepts

- [[concepts/distributional-learning]] — self-training is a special case where the training distribution is increasingly self-generated.
- [[concepts/self-improvement]] — self-training is one mechanism by which models attempt to improve themselves.
- [[concepts/program-synthesis]] — the source paper contrasts distribution-only self-training with mechanism-based learning.
- [[concepts/symbolic-model-synthesis]] — proposed as an alternative to purely statistical recursion.
- [[concepts/grounded-learning]] — the paper emphasizes that non-vanishing external signal changes the long-run behavior of the system.

## Practical interpretation

A useful rule of thumb is:

- **More grounding** tends to stabilize self-training.
- **Less grounding** increases the risk of collapse into low-diversity, self-referential behavior.

So self-training can be productive when it is embedded in an externally anchored workflow, but risky when it becomes a fully closed feedback loop.

## Related source

- [[summaries/symbolic-synthesis-limits-97402920]]


See also: [[summaries/autoregressive-synthesis-system-2d35cce9]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0457__core-enhancing-metacognition-with-label-free-self-evaluation-in-lrms]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0545__qualityflow-an-agentic-workflow-for-program-synthesis-controlled-by-llm-quality-]]