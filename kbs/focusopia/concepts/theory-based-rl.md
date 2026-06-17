---
sources: [summaries/hierarchical-planning-abstractions-0dbe7990.md]
brief: RL that plans with learned theories and reusable abstractions.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Theory-Based Reinforcement Learning

## Overview
Theory-Based Reinforcement Learning (TBRL) is a reinforcement learning approach that uses **structured theories, abstractions, and symbolic rules** to guide decision-making and planning. Rather than learning only a flat policy from state-action reward signals, a TBRL agent reasons with higher-level concepts that compress experience, support transfer, and make long-horizon tasks tractable.

TBRL sits at the intersection of [[concepts/symbolic-reasoning]], [[concepts/hierarchical-planning]], [[concepts/abstraction-learning]], and [[concepts/program-synthesis]]. It is especially relevant in domains where success depends on discovering reusable structure, composing subgoals, or turning repeated search into efficient navigation.

## Core Idea
The central idea is that an agent should not just learn policies; it should also learn or use **theories** about the environment.

These theories can include:
- reusable abstractions,
- symbolic relations,
- task decompositions,
- higher-level action sequences,
- planning rules that transfer across episodes,
- learned structural invariants that turn search into navigation.

By reasoning over these structures, the agent can plan more efficiently and often with fewer samples than purely end-to-end methods.

## Why It Matters
Standard RL often struggles when tasks are sparse, compositional, or require long-horizon reasoning. TBRL addresses this by giving the agent access to intermediate concepts that make planning tractable.

This matters because it can:
- improve **sample efficiency**,
- reduce reliance on brute-force exploration,
- support **combinatorial generalization**,
- enable more interpretable reasoning,
- bridge learned behavior with symbolic problem solving,
- reuse prior inference as structured memory instead of repeating search.

## Relation to Amortized Inference and Structural Compression
A useful way to understand TBRL is through the lens of [[concepts/amortized-inference]]. In both cases, repeated expensive reasoning is converted into a reusable form that makes future inference cheaper.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0275__the-homological-brain-parity-principle-and-amortized-inference]] adds a useful analogy: cognition can be seen as a process of **search, closure, and condensation**, where validated traces of search are collapsed into stable scaffolds. In TBRL terms, this resembles learning abstractions that turn repeated planning into fast reuse.

That perspective also connects TBRL to:
- [[concepts/search-to-navigation]] — moving from exploratory search to structured traversal,
- [[concepts/topological-condensation]] — compressing validated reasoning into reusable form,
- [[concepts/cognitive_compression]] — reducing complexity while preserving useful invariants.

## Relationship to the Source Documents
The paper [[summaries/hierarchical-planning-abstractions-0dbe7990]] describes **TheoryCoder-2**, a concrete TBRL-style agent that actively learns reusable abstractions from experience rather than relying on human-specified theories.

Key TBRL-related points from that work:
- earlier systems such as TheoryCoder used strong abstractions but depended on **hand-provided theories**;
- TheoryCoder-2 uses an LLM to **synthesize abstractions** from interaction history;
- those abstractions are then integrated into **hierarchical planning**;
- the result is improved performance and sample efficiency on environments like **BabyAI**, **MiniHack**, and **Sokoban**.

This makes the paper a concrete example of TBRL evolving from manually engineered theories toward **learned abstraction systems**.

The newer homological-brain paper broadens the same story: it frames abstraction formation as a form of topological condensation, reinforcing the idea that TBRL is not just about better policies, but about building reusable structure from repeated inference.

## Key Components of TBRL
### 1. Abstraction formation
The agent identifies patterns in experience and turns them into reusable concepts.

### 2. Hierarchical planning
Instead of planning only at the primitive action level, the agent plans over multiple levels of abstraction.

### 3. Theory reuse
Previously learned concepts can be reused across tasks, improving transfer.

### 4. Symbolic guidance
Theories can constrain search, reduce ambiguity, and make planning more purposeful.

### 5. Search condensation
Repeated exploratory reasoning is compressed into stable structure, so later episodes can navigate learned organization rather than rediscovering it.

## Benefits
TBRL is valuable when tasks have hidden structure that can be expressed as:
- objects and relations,
- subgoals and macros,
- procedures or programs,
- causal or intuitive theories,
- reusable reasoning templates,
- compressed search traces.

In these settings, a theory-aware agent can often outperform agents that rely only on raw trial-and-error learning.

## Related Concepts
- [[concepts/hierarchical-planning]]
- [[concepts/abstraction-learning]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-agents]]
- [[concepts/amortized-inference]]
- [[concepts/search-to-navigation]]
- [[concepts/topological-condensation]]

## See Also
- [[summaries/hierarchical-planning-abstractions-0dbe7990]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0275__the-homological-brain-parity-principle-and-amortized-inference]]

## Takeaway
TBRL is reinforcement learning with learned or supplied theories that help an agent plan, generalize, and solve structured tasks more efficiently by converting repeated search into reusable abstraction.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0594__stochastic-optimal-control-in-hilbert-spaces-c-1-1-regularity-of-the-value-funct]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0605__logic-q-improving-deep-reinforcement-learning-based-quantitative-trading-via-pro]]