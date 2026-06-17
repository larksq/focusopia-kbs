---
doc_type: source
venue: ICRA 2026
paper_index: 701
---

# 0701. ORN-CBF: Learning Observation-Conditioned Residual Neural Control Barrier Functions Via Hypernetworks

## Provenance

- arXiv: http://arxiv.org/abs/2509.16614v3
- PDF: https://arxiv.org/pdf/2509.16614v3
- Authors: Bojan Derajić, Sebastian Bernhard, Wolfgang Hönig
- Local PDF: not downloaded

## Linked summary

- [[summaries/0701 - ORN-CBF - Learning Observation-Conditioned Residual Neural Control Barrier Functions Via Hypernetworks]]

## Concepts

- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/robot-control|Robot Control]]

## Abstract

Control barrier functions (CBFs) have been demonstrated as an effective method for safety-critical
control of autonomous systems. Although CBFs are simple to deploy, their design remains challenging,
motivating the development of learning-based approaches. Yet, issues such as suboptimal safe sets,
applicability in partially observable environments, and lack of rigorous safety guarantees persist.
In this work, we propose observation-conditioned neural CBFs based on Hamilton-Jacobi (HJ)
reachability analysis, which approximately recover the maximal safe sets. We exploit certain
mathematical properties of the HJ value function, ensuring that the predicted safe set never
intersects with the observed failure set. Moreover, we leverage a hypernetwork-based architecture
that is particularly suitable for the design of observation-conditioned safety filters. The proposed
method is examined both in simulation and hardware experiments for a ground robot and a quadcopter.
The results show improved success rates and generalization to out-of-domain environments compared to
the baselines.

