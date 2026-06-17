---
doc_type: source
venue: ICRA 2026
paper_index: 359
---

# 0359. GRACE: A Unified 2D Multi-Robot Path Planning Simulator & Benchmark for Grid, Roadmap, and Continuous Environments

## Provenance

- arXiv: http://arxiv.org/abs/2603.10858v1
- PDF: https://arxiv.org/pdf/2603.10858v1
- Authors: Chuanlong Zang, Anna Mannucci, Isabelle Barz, Philipp Schillinger, Florian Lier, Wolfgang Hönig
- Local PDF: not downloaded

## Linked summary

- [[summaries/0359 - GRACE - A Unified 2D Multi-Robot Path Planning Simulator & Benchmark for Grid, Roadmap, and Continuous Environments]]

## Concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/path-planning|Path Planning]]

## Abstract

Advancing Multi-Agent Pathfinding (MAPF) and Multi-Robot Motion Planning (MRMP) requires platforms
that enable transparent, reproducible comparisons across modeling choices. Existing tools either
scale under simplifying assumptions (grids, homogeneous agents) or offer higher fidelity with less
comparable instrumentation. We present GRACE, a unified 2D simulator+benchmark that instantiates the
same task at multiple abstraction levels (grid, roadmap, continuous) via explicit, reproducible
operators and a common evaluation protocol. Our empirical results on public maps and representative
planners enable commensurate comparisons on a shared instance set. Furthermore, we quantify the
expected representation-fidelity trade-offs (MRMP solves instances at higher fidelity but lower
speed, while grid/roadmap planners scale farther). By consolidating representation, execution, and
evaluation, GRACE thereby aims to make cross-representation studies more comparable and provides a
means to advance multi-robot planning research and its translation to practice.

