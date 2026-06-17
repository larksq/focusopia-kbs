---
doc_type: source
venue: ICRA 2026
paper_index: 63
---

# 0063. SOE: Sample-Efficient Robot Policy Self-Improvement Via On-Manifold Exploration

## Provenance

- arXiv: http://arxiv.org/abs/2509.19292v1
- PDF: https://arxiv.org/pdf/2509.19292v1
- Authors: Yang Jin, Jun Lv, Han Xue, Wendi Chen, Chuan Wen, Cewu Lu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0063 - SOE - Sample-Efficient Robot Policy Self-Improvement Via On-Manifold Exploration]]

## Concepts

- [[concepts/limiting-their|Limiting Their]]
- [[concepts/policy-that|Policy That]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Intelligent agents progress by continually refining their capabilities through actively exploring
environments. Yet robot policies often lack sufficient exploration capability due to action mode
collapse. Existing methods that encourage exploration typically rely on random perturbations, which
are unsafe and induce unstable, erratic behaviors, thereby limiting their effectiveness. We propose
Self-Improvement via On-Manifold Exploration (SOE), a framework that enhances policy exploration and
improvement in robotic manipulation. SOE learns a compact latent representation of task-relevant
factors and constrains exploration to the manifold of valid actions, ensuring safety, diversity, and
effectiveness. It can be seamlessly integrated with arbitrary policy models as a plug-in module,
augmenting exploration without degrading the base policy performance. Moreover, the structured
latent space enables human-guided exploration, further improving efficiency and controllability.
Extensive experiments in both simulation and real-world tasks demonstrate that SOE consistently
outperforms prior methods, achieving higher task success rates, smoother and safer exploration, and
superior sample efficiency. These results establish on-manifold exploration as a principled approach
to sample-efficient policy self-improvement. Project website: https://ericjin2002.github.io/SOE

