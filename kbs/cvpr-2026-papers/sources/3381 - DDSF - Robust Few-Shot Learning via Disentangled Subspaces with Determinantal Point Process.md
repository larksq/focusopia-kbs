---
doc_type: source
venue: CVPR 2026
paper_index: 3381
---

# 3381. DDSF: Robust Few-Shot Learning via Disentangled Subspaces with Determinantal Point Process

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_DDSF_Robust_Few-Shot_Learning_via_Disentangled_Subspaces_with_Determinantal_Point_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_DDSF_Robust_Few-Shot_Learning_via_Disentangled_Subspaces_with_Determinantal_Point_CVPR_2026_paper.pdf
- Authors: Ye, Xulun, Mei, Yifan, Zhou, Kun, Wu, Zelei, Zhao, Jieyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3381 - DDSF - Robust Few-Shot Learning via Disentangled Subspaces with Determinantal Point Process]]

## Concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]

## Abstract

The performance of mean-based prototypical methods in few-shot learning is frequently compromised by
noise and hard positives, where entangled feature representations cause prototype instability. We
present a novel "Filter-Repair-Expand" framework grounded in Determinantal Point Process (DPP)
theory. The method leverages DPP as its core logic, employing it to estimate sample confidence to
filter anomalous samples from the initial set, guide a diffusion process via volume-maximization to
enhance the sample representation, and subsequently maximize the volume of synergistic disentangled
subspaces, constructing robust and diverse prototype subspaces. Experimental results establish new
state-of-the-art performance on multiple benchmarks, demonstrating significant gains in few-shot
learning robustness. Code is available at https://github.com/24sleeping90/DDSF.

