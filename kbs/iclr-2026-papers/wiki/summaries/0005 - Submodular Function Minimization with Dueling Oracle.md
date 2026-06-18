---
doc_type: short
full_text: sources/0005 - Submodular Function Minimization with Dueling Oracle.md
---

# Submodular Function Minimization with Dueling Oracle

## Source
- **Paper title:** Submodular Function Minimization with Dueling Oracle
- **OpenReview:** https://openreview.net/forum?id=BeMtzSH1d7
- **PDF:** https://openreview.net/pdf/292c7ad81d0077f84ba8757f469eecb7b0f5bcaf.pdf
- **Venue:** ICLR 2026 Poster
- **Authors:** Kaien Sho, Shinji Ito
- **Primary area:** optimization
- **Keywords:** submodular minimization, dueling oracle, preference-based optimization

## TL;DR
This paper studies submodular function minimization when the algorithm only receives noisy pairwise comparisons from a dueling oracle.

## Summary
The paper investigates **submodular function minimization** in a feedback model where direct function values are unavailable. Instead, the algorithm queries a **dueling oracle** that compares two candidate sets and returns noisy relative preference information about which set has lower function value.

A key modeling idea is the **transfer function**, which describes how differences in true function values map to the response distribution of the oracle. This lets the authors analyze performance under different noise-response regimes.

## Main contributions
- Proposes an algorithm for the **linear transfer function** setting.
- Proves an error rate of **O(n^{3/2} / sqrt(T))**, where:
  - `n` is the size of the ground set,
  - `T` is the number of oracle calls.
- Establishes matching-style lower bounds:
  - With a bounded-difference constraint on queried sets, any algorithm suffers at least **Ω(n^{3/2} / sqrt(T))** error.
  - Without that constraint, the lower bound becomes **Ω(n / sqrt(T))**.
- Extends the analysis to a **sigmoid transfer function**, designing an algorithm with error rate **O(n^{7/5} / T^{2/5})**.
- Derives analogous lower bounds for the sigmoid case as well.

## Key ideas
- The work adapts optimization over submodular functions to a **preference-based / comparison-based** feedback model.
- The **dueling oracle** introduces noise and makes the problem closer to [[concepts/preference-based-optimization]] than standard value-oracle optimization.
- The transfer-function view provides a way to analyze how informative comparisons are under different noise models.
- Lower bounds show that the proposed rates are essentially optimal in the constrained setting.

## Findings and significance
The central message is that submodular minimization remains feasible even with only noisy pairwise comparisons, but the best achievable error depends strongly on the oracle model and query constraints. The results identify regimes where the algorithm is optimal up to constant factors and clarify how much information is lost when moving from value access to comparison access.

## Related concepts
- [[concepts/submodular-optimization]]
- [[concepts/dueling-oracle]]
- [[concepts/preference-based-optimization]]
- [[concepts/noisy-comparison-oracles]]
- [[concepts/lower-bounds-in-optimization]]

## Related Concepts
- [[concepts/loss-design]]
- [[concepts/data-selection]]
