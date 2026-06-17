---
doc_type: source
venue: ICRA 2026
paper_index: 1115
---

# 1115. Symmetry-Aware Fusion of Vision and Tactile Sensing Via Bilateral Force Priors for Robotic Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2602.13689v1
- PDF: https://arxiv.org/pdf/2602.13689v1
- Authors: Wonju Lee, Matteo Grimaldi, Tao Yu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1115 - Symmetry-Aware Fusion of Vision and Tactile Sensing Via Bilateral Force Priors for Robotic Manipulation]]

## Concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Insertion tasks in robotic manipulation demand precise, contact-rich interactions that vision alone
cannot resolve. While tactile feedback is intuitively valuable, existing studies have shown that
naïve visuo-tactile fusion often fails to deliver consistent improvements. In this work, we propose
a Cross-Modal Transformer (CMT) for visuo-tactile fusion that integrates wrist-camera observations
with tactile signals through structured self- and cross-attention. To stabilize tactile embeddings,
we further introduce a physics-informed regularization that encourages bilateral force balance,
reflecting principles of human motor control. Experiments on the TacSL benchmark show that CMT with
symmetry regularization achieves a 96.59% insertion success rate, surpassing naïve and gated fusion
baselines and closely matching the privileged "wrist + contact force" configuration (96.09%). These
results highlight two central insights: (i) tactile sensing is indispensable for precise alignment,
and (ii) principled multimodal fusion, further strengthened by physics-informed regularization,
unlocks complementary strengths of vision and touch, approaching privileged performance under
realistic sensing.

