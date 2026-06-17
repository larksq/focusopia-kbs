---
sources: [summaries/row-constrained-strand-arrays-020a9911.md]
brief: A stochastic process model describing state transitions over time.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Markov Chains

A **Markov chain** is a stochastic model for a system that moves between discrete states over time, where the next state depends only on the current state and not on the full history. This makes Markov chains useful for analyzing processes with sequential decisions, uncertainty, and state-dependent dynamics.

## Core idea

A Markov chain represents:

- a finite or countable set of **states**
- **transition probabilities** between states
- an evolving process in which the present state summarizes the relevant past

Because of this memoryless structure, Markov chains are often used to derive expected hitting times, completion times, and policy performance bounds in scheduling and optimization problems.

## Why it matters

Markov chains are especially helpful when a process can be broken into repeated steps with probabilistic transitions. They allow analysts to:

- compute expected time to completion
- compare policies under uncertainty
- derive upper and lower bounds analytically
- reason about online vs offline control strategies

## In the source document

In [[summaries/row-constrained-strand-arrays-020a9911]], the authors decompose a row-constrained DNA synthesis process into a Markov chain to study expected completion time.

This Markov-chain formulation is used to show that:

- a simple **laggard-first** policy achieves asymptotic expected completion time of **(q + 3)L / 2**
- no **online policy without look-ahead** can asymptotically beat that bound
- a **single-symbol look-ahead** improves performance in the binary case
- the optimal **offline schedule** can be computed by dynamic programming

The Markov chain acts as the analytical backbone of the paper’s bounds: it turns a constrained synthesis scheduling problem into a tractable state-transition model.

## Related concepts

- [[concepts/online-algorithms]]
- [[concepts/look-ahead]]
- [[concepts/dynamic-programming]]
- [[concepts/scheduling]]
- [[concepts/dna-synthesis]]
- [[concepts/stochastic-processes]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0795__efficient-strategy-synthesis-for-switched-stochastic-systems-with-distributional]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0883__a-joint-srg-erosita-ztf-search-discovery-of-a-97-min-period-eclipsing-cataclysmi]]