---
doc_type: short
full_text: sources/3663 - SOTA - Self-adaptive Optimal Transport for Zero-Shot Classification with Multiple Foundation Models.md
---

# 3663. SOTA: Self-adaptive Optimal Transport for Zero-Shot Classification with Multiple Foundation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SOTA: Self-adaptive Optimal Transport for Zero-Shot Classification with Multiple Foundation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_SOTA_Self-adaptive_Optimal_Transport_for_Zero-Shot_Classification_with_Multiple_Foundation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_SOTA_Self-adaptive_Optimal_Transport_for_Zero-Shot_Classification_with_Multiple_Foundation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3663 - SOTA - Self-adaptive Optimal Transport for Zero-Shot Classification with Multiple Foundation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Zhanxuan, Xu, Qiyu, Duan, Yu, Tai, Yonghang, Li, Huafeng

