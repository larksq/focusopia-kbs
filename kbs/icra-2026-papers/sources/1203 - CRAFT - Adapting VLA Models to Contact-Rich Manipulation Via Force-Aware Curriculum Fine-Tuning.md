---
doc_type: source
venue: ICRA 2026
paper_index: 1203
---

# 1203. CRAFT: Adapting VLA Models to Contact-Rich Manipulation Via Force-Aware Curriculum Fine-Tuning

## Provenance

- arXiv: http://arxiv.org/abs/2602.12532v1
- PDF: https://arxiv.org/pdf/2602.12532v1
- Authors: Yike Zhang, Yaonan Wang, Xinxin Sun, Kaizhen Huang, Zhiyuan Xu, Junjie Ji, Zhengping Che, Jian Tang, Jingtao Sun
- Local PDF: not downloaded

## Linked summary

- [[summaries/1203 - CRAFT - Adapting VLA Models to Contact-Rich Manipulation Via Force-Aware Curriculum Fine-Tuning]]

## Concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/fine-tuning|Fine Tuning]]

## Abstract

Vision-Language-Action (VLA) models have shown a strong capability in enabling robots to execute
general instructions, yet they struggle with contact-rich manipulation tasks, where success requires
precise alignment, stable contact maintenance, and effective handling of deformable objects. A
fundamental challenge arises from the imbalance between high-entropy vision and language inputs and
low-entropy but critical force signals, which often leads to over-reliance on perception and
unstable control. To address this, we introduce CRAFT, a force-aware curriculum fine-tuning
framework that integrates a variational information bottleneck module to regulate vision and
language embeddings during early training. This curriculum strategy encourages the model to
prioritize force signals initially, before progressively restoring access to the full multimodal
information. To enable force-aware learning, we further design a homologous leader-follower
teleoperation system that collects synchronized vision, language, and force data across diverse
contact-rich tasks. Real-world experiments demonstrate that CRAFT consistently improves task
success, generalizes to unseen objects and novel task variations, and adapts effectively across
diverse VLA architectures, enabling robust and generalizable contact-rich manipulation.

