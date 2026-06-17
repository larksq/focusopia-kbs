---
doc_type: short
full_text: sources/0136 - RynnVLA-001 - Using Human Demonstrations to Improve Robot Manipulation.md
---

# 0136. RynnVLA-001: Using Human Demonstrations to Improve Robot Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RynnVLA-001: Using Human Demonstrations to Improve Robot Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.15212v1
- PDF: https://arxiv.org/pdf/2509.15212v1

## Abstract-backed summary

This paper presents RynnVLA-001, a vision-language-action(VLA) model built upon large-scale video
generative pretraining from human demonstrations. We propose a novel two-stage pretraining
methodology. The first stage, Ego-Centric Video Generative Pretraining, trains an Image-to-Video
model on 12M ego-centric manipulation videos to predict future frames conditioned on an initial
frame and a language instruction. The second stage, Human-Centric Trajectory-Aware Modeling, extends
this by jointly predicting future keypoint trajectories, thereby effectively bridging visual frame
prediction with action prediction. Furthermore, to enhance action representation, we propose
ActionVAE, a variational autoencoder that compresses sequences of actions into compact latent
embeddings, reducing the complexity of the VLA output space. When finetuned on the same downstream
robotics datasets, RynnVLA-001 achieves superior performance over state-of-the-art baselines,
demonstrating that the proposed pretraining strategy provides a more effective initialization for
VLA models.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0136 - RynnVLA-001 - Using Human Demonstrations to Improve Robot Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuming Jiang, Siteng Huang, Shengke Xue, Yaxi Zhao, Jun Cen, Sicong Leng, Kehan Li, Jiayan Guo, Kexiang Wang, Mingxiu Chen, Fan Wang, Deli Zhao, Xin Li

