---
doc_type: source
venue: ICRA 2026
paper_index: 977
---

# 0977. Multi-Robot Trajectory Planning Via Constrained Bayesian Optimization and Local Cost Map Learning with STL-Based Conflict Resolution

## Provenance

- arXiv: http://arxiv.org/abs/2603.05767v1
- PDF: https://arxiv.org/pdf/2603.05767v1
- Authors: Sourav Raxit, Abdullah Al Redwan Newaz, Jose Fuentes, Paulo Padrao, Ana Cavalcanti, Leonardo Bobadilla
- Local PDF: not downloaded

## Linked summary

- [[summaries/0977 - Multi-Robot Trajectory Planning Via Constrained Bayesian Optimization and Local Cost Map Learning with STL-Based Conflict Resolution]]

## Concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

We address multi-robot motion planning under Signal Temporal Logic (STL) specifications with
kinodynamic constraints. Exact approaches face scalability bottlenecks and limited adaptability,
while conventional sampling-based methods require excessive samples to construct optimal
trajectories. We propose a two-stage framework integrating sampling-based online learning with
formal STL reasoning. At the single-robot level, our constrained Bayesian Optimization-based Tree
search (cBOT) planner uses a Gaussian process as a surrogate model to learn local cost maps and
feasibility constraints, generating shorter collision-free trajectories with fewer samples. At the
multi-robot level, our STL-enhanced Kinodynamic Conflict-Based Search (STL-KCBS) algorithm
incorporates STL monitoring into conflict detection and resolution, ensuring specification
satisfaction while maintaining scalability and probabilistic completeness. Benchmarking demonstrates
improved trajectory efficiency and safety over existing methods. Real-world experiments with
autonomous surface vehicles validate robustness and practical applicability in uncertain
environments. The STLcBOT Planner will be released as an open-source package, and videos of
real-world and simulated experiments are available at https://stlbot.github.io/.

