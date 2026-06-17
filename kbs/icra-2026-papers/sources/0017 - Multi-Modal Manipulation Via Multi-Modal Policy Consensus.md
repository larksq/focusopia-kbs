---
doc_type: source
venue: ICRA 2026
paper_index: 17
---

# 0017. Multi-Modal Manipulation Via Multi-Modal Policy Consensus

## Provenance

- arXiv: http://arxiv.org/abs/2509.23468v3
- PDF: https://arxiv.org/pdf/2509.23468v3
- Authors: Haonan Chen, Jiaming Xu, Hongyu Chen, Kaiwen Hong, Binghao Huang, Chaoqi Liu, Jiayuan Mao, Yunzhu Li, Yilun Du, Katherine Driggs-Campbell
- Local PDF: not downloaded

## Linked summary

- [[summaries/0017 - Multi-Modal Manipulation Via Multi-Modal Policy Consensus]]

## Concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/multi-modal|Multi Modal]]

## Abstract

Effectively integrating diverse sensory modalities is crucial for robotic manipulation. However, the
typical approach of feature concatenation is often suboptimal: dominant modalities such as vision
can overwhelm sparse but critical signals like touch in contact-rich tasks, and monolithic
architectures cannot flexibly incorporate new or missing modalities without retraining. Our method
factorizes the policy into a set of diffusion models, each specialized for a single representation
(e.g., vision or touch), and employs a router network that learns consensus weights to adaptively
combine their contributions, enabling incremental of new representations. We evaluate our approach
on simulated manipulation tasks in {RLBench}, as well as real-world tasks such as occluded object
picking, in-hand spoon reorientation, and puzzle insertion, where it significantly outperforms
feature-concatenation baselines on scenarios requiring multimodal reasoning. Our policy further
demonstrates robustness to physical perturbations and sensor corruption. We further conduct
perturbation-based importance analysis, which reveals adaptive shifts between modalities.

