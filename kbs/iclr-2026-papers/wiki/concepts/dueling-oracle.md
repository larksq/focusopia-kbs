---
sources: [summaries/0005 - Submodular Function Minimization with Dueling Oracle.md]
brief: A noisy pairwise-comparison oracle that returns relative preferences.
---

# Dueling Oracle

A **dueling oracle** is a feedback model that answers **pairwise comparison queries** rather than returning exact function values. Given two candidate objects, sets, or solutions, the oracle returns noisy information about which one is better according to an underlying objective.

In optimization, this creates a setting where the learner must infer the structure of the objective from **relative feedback** instead of direct evaluation. This is closely related to [[concepts/preference-based-optimization]] and [[concepts/noisy-comparison-oracles]].

## Core idea

Instead of asking “What is the value of this candidate?”, the algorithm asks:

- “Which of these two candidates has lower objective value?”

The response may be stochastic, so repeated queries can be necessary. The noise model is often described through a **transfer function**, which maps the true difference in objective values to the probability distribution over oracle responses.

## Why it matters

Dueling oracles are useful when:

- direct measurements are unavailable or expensive,
- only human or relative feedback is observable,
- the learning process must work from comparisons rather than numeric labels.

This makes them a natural model for [[concepts/preference-based-optimization]] and a useful abstraction in settings where exact value access is replaced by rankings or noisy judgments.

## In the source paper

The paper [[summaries/0005 - Submodular Function Minimization with Dueling Oracle]] studies **submodular function minimization** under a dueling oracle. Its main contribution is to analyze how well minimization can be performed when the algorithm only receives noisy pairwise comparisons.

Key points from that work:

- The oracle provides **relative feedback on function values between two queried sets**.
- The analysis depends on the oracle’s **transfer function**.
- For a **linear transfer function**, the paper gives an algorithm with error rate **O(n^{3/2} / sqrt(T))**.
- It also proves matching lower bounds under a bounded-query-difference constraint, showing near-optimality.
- For a **sigmoid transfer function**, the paper derives a different rate, **O(n^{7/5} / T^{2/5})**, with analogous lower bounds.

## Related concepts

- [[concepts/preference-based-optimization]]
- [[concepts/noisy-comparison-oracles]]
- [[concepts/submodular-optimization]]
- [[concepts/lower-bounds-in-optimization]]
- [[summaries/0005 - Submodular Function Minimization with Dueling Oracle]]

## Intuition

A dueling oracle turns optimization into a contest between two candidates. The learner does not observe the objective directly; it only learns which candidate is preferred, and even that signal can be noisy. The main challenge is to design algorithms that are efficient enough to overcome this weak feedback while still achieving provable error guarantees.