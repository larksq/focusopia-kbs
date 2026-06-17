---
doc_type: source
venue: ICRA 2026
paper_index: 261
---

# 0261. Fast Motion Planning for Non-Holonomic Mobile Robots Via a Rectangular Corridor Representation of Structured Environments

## Provenance

- arXiv: http://arxiv.org/abs/2602.09714v1
- PDF: https://arxiv.org/pdf/2602.09714v1
- Authors: Alejandro Gonzalez-Garcia, Sebastiaan Wyns, Sonia De Santis, Jan Swevers, Wilm Decré
- Local PDF: not downloaded

## Linked summary

- [[summaries/0261 - Fast Motion Planning for Non-Holonomic Mobile Robots Via a Rectangular Corridor Representation of Structured Environments]]

## Concepts

- [[concepts/complex-environments|Complex Environments]]
- [[concepts/enables-robots|Enables Robots]]
- [[concepts/mobile-robots|Mobile Robots]]
- [[concepts/motion-planning|Motion Planning]]

## Abstract

We present a complete framework for fast motion planning of non-holonomic autonomous mobile robots
in highly complex but structured environments. Conventional grid-based planners struggle with
scalability, while many kinematically-feasible planners impose a significant computational burden
due to their search space complexity. To overcome these limitations, our approach introduces a
deterministic free-space decomposition that creates a compact graph of overlapping rectangular
corridors. This method enables a significant reduction in the search space, without sacrificing path
resolution. The framework then performs online motion planning by finding a sequence of rectangles
and generating a near-time-optimal, kinematically-feasible trajectory using an analytical planner.
The result is a highly efficient solution for large-scale navigation. We validate our framework
through extensive simulations and on a physical robot. The implementation is publicly available as
open-source software.

