---
doc_type: short
full_text: sources/1200 - CMoE - Contrastive Mixture of Experts for Motion Control and Terrain Adaptation of Humanoid Robots.md
---

# 1200. CMoE: Contrastive Mixture of Experts for Motion Control and Terrain Adaptation of Humanoid Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CMoE: Contrastive Mixture of Experts for Motion Control and Terrain Adaptation of Humanoid Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.03067v1
- PDF: https://arxiv.org/pdf/2603.03067v1

## Abstract-backed summary

For effective deployment in real-world environments, humanoid robots must autonomously navigate a
diverse range of complex terrains with abrupt transitions. While the Vanilla mixture of experts
(MoE) framework is theoretically capable of modeling diverse terrain features, in practice, the
gating network exhibits nearly uniform expert activations across different terrains, weakening the
expert specialization and limiting the model's expressive power. To address this limitation, we
introduce CMoE, a novel single-stage reinforcement learning framework that integrates contrastive
learning to refine expert activation distributions. By imposing contrastive constraints, CMoE
maximizes the consistency of expert activations within the same terrain while minimizing their
similarity across different terrains, thereby encouraging experts to specialize in distinct terrain
types. We validated our approach on the Unitree G1 humanoid robot through a series of challenging
experiments. Results demonstrate that CMoE enables the robot to traverse continuous steps up to 20
cm high and gaps up to 80 cm wide, while achieving robust and natural gait across diverse mixed
terrains, surpassing the limits of existing methods. To support further research and foster
community development, we release our code publicly.

## Key concepts

- [[concepts/enables-robots|Enables Robots]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robots-must|Robots Must]]

## Source note

- [[sources/1200 - CMoE - Contrastive Mixture of Experts for Motion Control and Terrain Adaptation of Humanoid Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shihao Ma, Hongjin Chen, Zijun Xu, Yi Zhao, Ke Wu, Ruichen Yang, Leyao Zou, Zhongxue Gan, Wenchao Ding

