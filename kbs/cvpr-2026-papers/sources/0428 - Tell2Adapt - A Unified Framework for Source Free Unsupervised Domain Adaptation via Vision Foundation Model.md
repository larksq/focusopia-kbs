---
doc_type: source
venue: CVPR 2026
paper_index: 428
---

# 0428. Tell2Adapt: A Unified Framework for Source Free Unsupervised Domain Adaptation via Vision Foundation Model

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Tell2Adapt_A_Unified_Framework_for_Source_Free_Unsupervised_Domain_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Tell2Adapt_A_Unified_Framework_for_Source_Free_Unsupervised_Domain_Adaptation_CVPR_2026_paper.pdf
- Authors: Shi, Yulong, Li, Shijie, Li, Ziyi, Qi, Lin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0428 - Tell2Adapt - A Unified Framework for Source Free Unsupervised Domain Adaptation via Vision Foundation Model]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Source Free Unsupervised Domain Adaptation (SFUDA) is critical for deploying deep learning models
across diverse clinical settings. However, existing methods are typically designed for low-gap,
specific domain shifts and cannot generalize into a unified, multi-modalities, and multi-target
framework, which presents a major barrier to real-world application. To overcome this issue, we
introduce Tell2Adapt, a novel SFUDA framework that harnesses the vast, generalizable knowledge of
the Vision Foundation Model (VFM). Our approach ensures high-fidelity VFM prompts through
Context-Aware Prompts Regularization (CAPR), which robustly translates varied text prompts into
canonical instructions. This enables the generation of high-quality pseudo-labels for efficiently
adapting the lightweight student model to target domain. To guarantee clinical reliability, the
framework incorporates Visual Plausibility Refinement (VPR), which leverages the VFM's anatomical
knowledge to re-ground the adapted model's predictions in target image's low-level visual features,
effectively removing noise and false positives. We conduct one of the most extensive SFUDA
evaluations to date, validating our framework across 10 domain adaptation directions and 22
anatomical targets, including brain, cardiac, polyp, and abdominal targets. Our results demonstrate
that Tell2Adapt consistently outperforms existing approaches, achieving SOTA for a unified SFUDA
framework in medical image segmentation. Code are avaliable at GitHub.

