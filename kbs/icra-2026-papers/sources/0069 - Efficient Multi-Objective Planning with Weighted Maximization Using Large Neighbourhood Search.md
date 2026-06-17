---
doc_type: source
venue: ICRA 2026
paper_index: 69
---

# 0069. Efficient Multi-Objective Planning with Weighted Maximization Using Large Neighbourhood Search

## Provenance

- arXiv: http://arxiv.org/abs/2604.04826v1
- PDF: https://arxiv.org/pdf/2604.04826v1
- Authors: Krishna Kalavadia, Shamak Dutta, Yash Vardhan Pant, Stephen L. Smith
- Local PDF: not downloaded

## Linked summary

- [[summaries/0069 - Efficient Multi-Objective Planning with Weighted Maximization Using Large Neighbourhood Search]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/planning-that|Planning That]]

## Abstract

Autonomous navigation often requires the simultaneous optimization of multiple objectives. The most
common approach scalarizes these into a single cost function using a weighted sum, but this method
is unable to find all possible trade-offs and can therefore miss critical solutions. An alternative,
the weighted maximum of objectives, can find all Pareto-optimal solutions, including those in
non-convex regions of the trade-off space that weighted sum methods cannot find. However, the
increased computational complexity of finding weighted maximum solutions in the discrete domain has
limited its practical use. To address this challenge, we propose a novel search algorithm based on
the Large Neighbourhood Search framework that efficiently solves the weighted maximum planning
problem. Through extensive simulations, we demonstrate that our algorithm achieves comparable
solution quality to existing weighted maximum planners with a runtime improvement of 1-2 orders of
magnitude, making it a viable option for autonomous navigation.

