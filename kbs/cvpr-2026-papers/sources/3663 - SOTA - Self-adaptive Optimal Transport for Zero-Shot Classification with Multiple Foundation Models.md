---
doc_type: source
venue: CVPR 2026
paper_index: 3663
---

# 3663. SOTA: Self-adaptive Optimal Transport for Zero-Shot Classification with Multiple Foundation Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_SOTA_Self-adaptive_Optimal_Transport_for_Zero-Shot_Classification_with_Multiple_Foundation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_SOTA_Self-adaptive_Optimal_Transport_for_Zero-Shot_Classification_with_Multiple_Foundation_CVPR_2026_paper.pdf
- Authors: Hu, Zhanxuan, Xu, Qiyu, Duan, Yu, Tai, Yonghang, Li, Huafeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3663 - SOTA - Self-adaptive Optimal Transport for Zero-Shot Classification with Multiple Foundation Models]]

## Concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Foundation models have attracted widespread attention across domains due to their powerful zero-shot
classification capabilities. This work is motivated by two key observations: (1) Vision-Language
Models (VLMs), such as CLIP, often over-rely on class-level textual priors and struggle to capture
fine-grained visual cues, whereas Vision-only Foundation Models (VFMs), such as DINO, provide rich
and discriminative visual features but lack semantic alignment; (2) the performance of different
VLMs varies considerably across datasets owing to differences in pre-training. To address these
challenges, we propose SOTA (Self-adaptive Optimal TrAnsport), a training-free ensemble framework
that integrates the outputs of multiple foundation models (VFMs or VLMs) by learning a self-adaptive
transport plan. Notably, SOTA is prior-free and automatically balances model contributions.
Extensive experiments across diverse domains, including natural images, medical pathology, and
remote sensing, validate the generalizability of SOTA. The results consistently show that it
effectively leverages the complementary strengths of different foundation models and achieves
substantial improvements over individual models. The implementation code is available at:
https://github.com/Afleve/self-adaptive-Optimal-Transport.

