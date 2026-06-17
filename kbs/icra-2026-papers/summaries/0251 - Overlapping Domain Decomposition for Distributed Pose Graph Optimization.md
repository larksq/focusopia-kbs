---
doc_type: short
full_text: sources/0251 - Overlapping Domain Decomposition for Distributed Pose Graph Optimization.md
---

# 0251. Overlapping Domain Decomposition for Distributed Pose Graph Optimization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Overlapping Domain Decomposition for Distributed Pose Graph Optimization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.03499v1
- PDF: https://arxiv.org/pdf/2603.03499v1

## Abstract-backed summary

We present ROBO (Riemannian Overlapping Block Optimization), a distributed and parallel approach to
multi-robot pose graph optimization (PGO) based on the idea of overlapping domain decomposition.
ROBO offers a middle ground between centralized and fully distributed solvers, where the amount of
pose information shared between robots at each optimization iteration can be set according to the
available communication resources. Sharing additional pose information between neighboring robots
effectively creates overlapping optimization blocks in the underlying pose graph, which
substantially reduces the number of iterations required to converge. Through extensive experiments
on benchmark PGO datasets, we demonstrate the applicability and feasibility of ROBO in different
initialization scenarios, using various cost functions, and under different communication regimes.
We also analyze the tradeoff between the increased communication and local computation required by
ROBO's overlapping blocks and the resulting faster convergence. We show that overlaps with an
average inter-robot data cost of only 36 Kb per iteration can converge 3.1$\times$ faster in terms
of iterations than state-of-the-art distributed PGO approaches. Furthermore, we develop an
asynchronous variant of ROBO that is robust to network delays and suitable for real-world robotic
applications.

## Key concepts

- [[concepts/multi-robot|Multi Robot]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/robotic-applications|Robotic Applications]]

## Source note

- [[sources/0251 - Overlapping Domain Decomposition for Distributed Pose Graph Optimization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Aneesa Sonawalla, Yulun Tian, Jonathan P. How

