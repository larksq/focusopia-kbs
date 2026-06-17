---
doc_type: source
venue: CVPR 2026
paper_index: 1657
---

# 1657. SigLino: Efficient Multi-Teacher Distillation for Agglomerative Vision Foundation Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chaybouti_SigLino_Efficient_Multi-Teacher_Distillation_for_Agglomerative_Vision_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chaybouti_SigLino_Efficient_Multi-Teacher_Distillation_for_Agglomerative_Vision_Foundation_Models_CVPR_2026_paper.pdf
- Authors: Chaybouti, Sofian, Narayan, Sanath, Dahou, Yasser, Khắc, Phúc H. Lê, Singh, Ankit, Huynh, Ngoc, Para, Wamiq Reyaz, Kuehne, Hilde, Hacid, Hakim
- Local PDF: not downloaded

## Linked summary

- [[summaries/1657 - SigLino - Efficient Multi-Teacher Distillation for Agglomerative Vision Foundation Models]]

## Concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision foundation models trained via multi-teacher distillation offer a promising path toward
unified visual representations, yet the learning dynamics and data efficiency of such approaches
remain underexplored. In this paper, we systematically study multi-teacher distillation for vision
foundation models and identify key factors that enable training at lower computational cost. We
introduce SigLino, an efficient family of agglomerative vision foundation models that distill
knowledge from SigLIP2 and DINOv3 simultaneously into Dense and Mixture-of-Experts students. We show
that (1) our Asymmetric Relation-Knowledge Distillation loss preserves the geometric properties of
each teacher while enabling effective knowledge transfer, (2) token-balanced batching that packs
varying-resolution images into sequences with uniform token budgets stabilizes representation
learning across resolutions without sacrificing performance, (3) hierarchical clustering and
sampling of training data--typically reserved for self-supervised learning--substantially improves
sample efficiency over random sampling for multi-teacher distillation, and (4) the resulting
representations transfer effectively to early-fusion Grounding-VLMs, outperforming models trained
from scratch. By combining these findings, we curate OpenLVD200M, a 200M-image corpus that
demonstrates superior efficiency for multi-teacher distillation. Instantiated in a
Mixture-of-Experts, our SigLino-MoE initializes an early-fusion Grounding-VLM that replaces the
conventional ViT-LLM stack, demonstrating improved performance compared to a model trained from
scratch. We release OpenLVD200M and distilled checkpoints.

