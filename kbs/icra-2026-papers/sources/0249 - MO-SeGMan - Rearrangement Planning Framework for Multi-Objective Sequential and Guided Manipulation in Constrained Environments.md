---
doc_type: source
venue: ICRA 2026
paper_index: 249
---

# 0249. MO-SeGMan: Rearrangement Planning Framework for Multi-Objective Sequential and Guided Manipulation in Constrained Environments

## Provenance

- arXiv: http://arxiv.org/abs/2511.01476v1
- PDF: https://arxiv.org/pdf/2511.01476v1
- Authors: Cankut Bora Tuncer, Marc Toussaint, Ozgur S. Oguz
- Local PDF: not downloaded

## Linked summary

- [[summaries/0249 - MO-SeGMan - Rearrangement Planning Framework for Multi-Objective Sequential and Guided Manipulation in Constrained Environments]]

## Concepts

- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/complex-environments|Complex Environments]]
- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]

## Abstract

In this work, we introduce MO-SeGMan, a Multi-Objective Sequential and Guided Manipulation planner
for highly constrained rearrangement problems. MO-SeGMan generates object placement sequences that
minimize both replanning per object and robot travel distance while preserving critical dependency
structures with a lazy evaluation method. To address highly cluttered, non-monotone scenarios, we
propose a Selective Guided Forward Search (SGFS) that efficiently relocates only critical obstacles
and to feasible relocation points. Furthermore, we adopt a refinement method for adaptive subgoal
selection to eliminate unnecessary pick-and-place actions, thereby improving overall solution
quality. Extensive evaluations on nine benchmark rearrangement tasks demonstrate that MO-SeGMan
generates feasible motion plans in all cases, consistently achieving faster solution times and
superior solution quality compared to the baselines. These results highlight the robustness and
scalability of the proposed framework for complex rearrangement planning problems.

