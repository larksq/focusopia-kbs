---
sources: [summaries/0043 - Gradient-Based Diversity Optimization with Differentiable Top-$k$ Objective.md, summaries/0005 - Submodular Function Minimization with Dueling Oracle.md]
brief: Optimization of set functions with diminishing returns structure.
---

# Submodular Optimization

## Definition
**Submodular optimization** studies problems where the objective is a **submodular set function**—a function on sets with a diminishing-returns property. In simple terms, adding an element to a smaller set usually provides at least as much gain as adding it to a larger set.

Submodular structure appears in many combinatorial optimization tasks, including coverage, sensor placement, influence maximization, active learning, and ranking/diversification problems.

## Core properties
- **Diminishing returns:** the marginal contribution of an element decreases as the context set grows.
- **Combinatorial domain:** the decision variable is typically a subset of a ground set.
- **Algorithmic goals:** maximize or minimize the objective under exact or limited feedback.
- **Scalable structure:** submodularity often enables approximation guarantees or specialized exact methods.

## Why it matters
Submodular optimization is important because it provides a tractable mathematical structure for many large-scale selection problems. Even when exact optimization is hard, the submodular property often supports strong theoretical guarantees.

## Connection to noisy-feedback optimization
A major extension of the classical setting is when the algorithm does **not** observe exact function values. Instead, it may only receive comparisons, rankings, or other partial feedback. This leads to [[concepts/preference-based-optimization]] and related noisy oracle models such as [[concepts/dueling-oracle]].

The source paper [[summaries/0005 - Submodular Function Minimization with Dueling Oracle]] studies one such setting: **submodular minimization with a dueling oracle**. It shows that submodular optimization can still be performed under comparison-only feedback, but the achievable error rates depend on the oracle noise model and on constraints placed on queried sets.

## Example from the source document
In [[summaries/0005 - Submodular Function Minimization with Dueling Oracle]], the authors analyze submodular minimization under a noisy pairwise comparison oracle. They introduce a **transfer function** that links true function-value differences to the oracle response distribution, then derive algorithms and matching lower bounds for both linear and sigmoid transfer functions.

This illustrates a broader theme in submodular optimization: the objective structure is preserved, but the feedback model can dramatically change the algorithmic and statistical difficulty.

## Related concepts
- [[concepts/dueling-oracle]]
- [[concepts/preference-based-optimization]]
- [[concepts/noisy-comparison-oracles]]
- [[concepts/lower-bounds-in-optimization]]
- [[summaries/0005 - Submodular Function Minimization with Dueling Oracle]]

See also: [[summaries/0043 - Gradient-Based Diversity Optimization with Differentiable Top-$k$ Objective]]