---
doc_type: short
full_text: sources/2604-14768-cotevol-self-evolving-chain-of-thoughts-for-data-synthesis-in-mathematical-reaso.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2249
focusopia_cluster_tags:
  - focusopia/cluster/verifiable-rewards-2249
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verifiable-rewards-2249
---

# CoTEvol: Self-Evolving Chain-of-Thoughts for Data Synthesis in Mathematical Reasoning

## Source

- **Type:** arXiv paper
- **arXiv ID:** 2604.14768
- **Canonical URL:** https://arxiv.org/abs/2604.14768
- **PDF URL:** https://arxiv.org/pdf/2604.14768
- **Published:** 2026-04-16
- **Authors:** Zhuo Wang, Zhuo Zhang, Yafu Li, Yu Cheng, Lizhen Qu, Zenglin Xu

## Core Contribution

CoTEvol proposes a population-based evolutionary framework for synthesizing chain-of-thought reasoning data for mathematical reasoning. Instead of relying primarily on manual annotation or one-shot distillation from stronger models, it treats [[concepts/chain-of-thought-reasoning]] trajectories as candidates that can be selected, crossed over, mutated, and filtered according to task-aware fitness signals.

The key idea is that reasoning traces can self-evolve: a population of candidate solutions is iteratively improved through global trajectory-level recombination and local step-level edits. This positions [[concepts/evolutionary-data-synthesis]] as a scalable route for producing accurate and diverse reasoning supervision.

## Method Overview

CoTEvol frames CoT generation as an evolutionary search process over complete reasoning trajectories.

### 1. Population of reasoning trajectories

The method begins with an initial pool of candidate chain-of-thought solutions for mathematical problems. Each candidate includes intermediate reasoning steps and a final answer. These trajectories are evaluated not only for correctness, but also for their usefulness as training data.

### 2. Reflective global crossover

At the trajectory level, CoTEvol performs reflective crossover: useful reasoning fragments from different candidate trajectories are recombined to produce new trajectories. This encourages the system to preserve strong global solution structures while exploring alternative derivations.

This is closely related to [[concepts/reasoning-trajectory-search]], where the unit of search is not a token or answer alone, but a structured path through intermediate reasoning states.

### 3. Uncertainty-guided local mutation

At the step level, CoTEvol identifies uncertain or weak reasoning steps and mutates them locally. Rather than rewriting the entire solution, it targets likely failure points in the chain. This makes the search more efficient and helps maintain coherent parts of the reasoning trace.

This mutation mechanism connects to [[concepts/test-time-compute-control]] because it selectively allocates additional computation to uncertain reasoning segments instead of expanding all trajectories uniformly.

### 4. Lightweight task-aware fitness

Candidate trajectories are scored with lightweight fitness functions designed for mathematical reasoning. These fitness signals guide selection toward trajectories that are both correct and diverse. The emphasis on lightweight evaluation is important because large-scale CoT synthesis must avoid expensive human review or repeated strong-model verification.

## Key Findings

- CoTEvol improves the quality of synthesized mathematical reasoning data by iteratively refining candidate chain-of-thought trajectories.
- Models trained on the evolved trajectories show improved math benchmark performance compared with baselines using less structured synthetic data.
- Evolutionary operations help balance correctness and diversity, two properties that are often in tension in synthetic reasoning data.
- Local mutation guided by uncertainty provides a more targeted alternative to full-solution regeneration.
- The paper supports the broader thesis that reasoning supervision can be generated through search and self-improvement rather than only through human curation or strong-model distillation.

## Conceptual Significance

CoTEvol belongs to a family of methods that increase reasoning capability by modifying the data-generation process rather than only changing model architecture or inference-time decoding. Its contribution is especially relevant to [[concepts/synthetic-reasoning-data]], [[concepts/chain-of-thought-distillation]], and [[concepts/mathematical-reasoning]].

The work also helps clarify distinctions among several reasoning-efficiency approaches:

- **Textual CoT:** explicit natural-language intermediate reasoning, as used in CoTEvol.
- **Continuous latent reasoning:** hidden-state or embedding-space reasoning without explicit textual traces, linked to [[concepts/latent-reasoning]].
- **Discrete abstract tokens:** compressed symbolic or learned reasoning markers, linked to [[concepts/chain-of-thought-compression]].
- **Looped recurrence:** repeated computation through recurrent passes, linked to [[concepts/recurrent-reasoning]].
- **Working-memory blocks:** persistent intermediate memory structures, linked to [[concepts/working-memory-for-llms]].
- **Dynamic reasoning-depth control:** adaptive allocation of compute by problem or step difficulty, linked to [[concepts/test-time-compute-control]].

CoTEvol remains primarily in the textual CoT synthesis regime, but its uncertainty-guided mutation makes it relevant to adaptive compute and reasoning-depth control.

## Useful Connections

- [[concepts/chain-of-thought-reasoning]] — CoTEvol directly evolves explicit CoT traces.
- [[concepts/synthetic-reasoning-data]] — The paper is about generating training data for reasoning models.
- [[concepts/evolutionary-data-synthesis]] — The central method is evolutionary search over reasoning trajectories.
- [[concepts/reasoning-trajectory-search]] — The unit of optimization is a full reasoning path.
- [[concepts/mathematical-reasoning]] — The target domain is math problem solving.
- [[concepts/chain-of-thought-distillation]] — CoTEvol offers an alternative to simple distillation from stronger models.
- [[concepts/test-time-compute-control]] — Uncertainty-guided mutation resembles selective compute allocation.
- [[concepts/chain-of-thought-compression]] — Relevant contrast: CoTEvol expands and improves textual traces rather than compressing them.
- [[concepts/latent-reasoning]] — Relevant contrast: CoTEvol uses explicit language traces rather than hidden latent reasoning.

## Takeaway

CoTEvol demonstrates that chain-of-thought data can be treated as an evolving population of reasoning trajectories. By combining trajectory-level crossover, step-level uncertainty-guided mutation, and task-aware fitness, it provides a scalable recipe for producing diverse and accurate mathematical reasoning supervision.

## Related Concepts
- [[concepts/closed-loop-distillation]]
- [[concepts/retrieval-guided-learning]]
- [[concepts/verifiable-rewards]]
- [[concepts/improvement-dynamics-evaluation]]
- [[concepts/trajectory-level-preference-supervision]]
