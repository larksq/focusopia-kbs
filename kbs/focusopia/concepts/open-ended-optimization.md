---
sources: [summaries/arc-abstraction-atlas-a0cfa409.md, summaries/ising-decomposition-algorithm-070cff7b.md, summaries/free-market-algorithm-4ef6527f.md]
brief: Optimization that grows objectives, representations, and solution space during search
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

# Open-Ended Optimization

## Overview
Open-ended optimization is a family of search and discovery methods designed for problems where the space of possible solutions is not fixed in advance and may expand, evolve, or become redefined during the search process. Instead of optimizing against a fully specified objective in a bounded search space, the system must often discover useful structure, generate new candidates, and adapt its own representation of what counts as a solution.

This concept is especially relevant to [[concepts/compositional-reasoning]], [[concepts/symbolic-systems]], [[concepts/program-synthesis]], and systems that aim to grow abstractions during search rather than assume them from the start.

## Why it matters
Traditional optimization methods such as genetic algorithms, particle swarm optimization, or simulated annealing usually operate with:
- a fixed objective function,
- a predefined representation of candidates,
- and a known search space.

Open-ended optimization relaxes those assumptions. This makes it useful for domains like:
- scientific discovery,
- program synthesis,
- causal or generative reasoning,
- compositional search over structured artifacts,
- and discovery tasks where new intermediate structures can appear.

It is especially powerful when the system does not merely need to find the best answer, but must also help define what counts as a useful answer in the first place.

## Key properties
### 1. The objective may be emergent
In open-ended settings, fitness or utility may arise from interactions among agents, environment, or generated structures rather than being explicitly prescribed.

### 2. The search space can grow
The system may discover new actions, objects, rules, or compositions as it runs. This is a major distinction from closed-world optimization.

### 3. Representations may be learned or expanded
Useful abstractions, hierarchies, or symbolic building blocks can be created during the search itself.

### 4. Solutions may be structured
The output is often not a single best item, but a network, program, pathway, or other compositional structure.

### 5. The system may search over goal definitions themselves
A deeper form of open-ended optimization does not just search for solutions inside a fixed objective; it searches over the space of objectives or goal representations. This is closely related to [[concepts/reward-modeling]] and symbolic goal generation.

## Connection to the source document
The paper summarized in [[summaries/free-market-algorithm-4ef6527f]] presents the **Free-Market Algorithm (FMA)** as an example of open-ended optimization.

Its main open-ended features are:
- **emergent fitness** through supply-and-demand dynamics,
- an **open-ended search space** rather than a fixed one,
- **hierarchical pathway networks** as solution forms,
- and a modular architecture where only domain rules change while the market mechanism stays constant.

The paper uses this framework in two very different settings:
- **prebiotic chemistry**, where the system discovers feasible molecular synthesis routes,
- and **macroeconomic forecasting**, where it predicts GDP using a single input-output table and no fitted parameters.

The newer paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0695__goals-as-reward-producing-programs]] extends this idea from search over solutions to search over **goal programs** themselves. It models human goals as reward-producing programs, then uses program synthesis and quality-diversity search to generate novel human-like goals. This is relevant because it shows an open-ended system in which the target space is not just large, but expressive enough to encode **goal structure, temporal constraints, and evaluable progress traces**.

That work suggests a broader interpretation of open-ended optimization:
- not only discovering better artifacts,
- but also discovering better **objective representations**,
- and sampling novel candidates from evolving symbolic spaces.

## Related ideas
Open-ended optimization overlaps with several broader ideas:
- [[concepts/emergent-search]] — search where useful structure emerges during exploration.
- [[concepts/assembly-theory]] — measuring or explaining the accumulation of structured complexity.
- [[concepts/compositional-reasoning]] — solving problems by combining reusable parts.
- [[concepts/symbolic-systems]] — using rules, abstractions, or discrete structures as part of search.
- [[concepts/reward-modeling]] — representing objectives explicitly, including learned or structured rewards.
- [[concepts/quality-diversity]] — exploring many high-quality solutions rather than a single optimum.
- [[concepts/program-synthesis]] — generating programs that may serve as solutions, goals, or search operators.

## Practical implications
Open-ended optimization is attractive when:
- the problem cannot be fully specified upfront,
- the solution representation may need to evolve,
- or the system must discover novel decompositions rather than choose among known options.

It suggests a shift from "find the best candidate in this space" to "grow the space while searching it."

## Related page
- [[summaries/free-market-algorithm-4ef6527f]]

See also: [[summaries/ising-decomposition-algorithm-070cff7b]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0134__self-improving-language-models-for-evolutionary-program-synthesis-a-case-study-o]]

See also: [[summaries/arc-abstraction-atlas-a0cfa409]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0266__optimal-pulse-patterns-through-a-hybrid-optimal-control-perspective]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0277__efficient-and-programmable-exploration-of-synthesizable-chemical-space]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0695__goals-as-reward-producing-programs]]