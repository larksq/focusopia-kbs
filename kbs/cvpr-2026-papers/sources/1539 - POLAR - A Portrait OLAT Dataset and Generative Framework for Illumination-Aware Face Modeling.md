---
doc_type: source
venue: CVPR 2026
paper_index: 1539
---

# 1539. POLAR: A Portrait OLAT Dataset and Generative Framework for Illumination-Aware Face Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_POLAR_A_Portrait_OLAT_Dataset_and_Generative_Framework_for_Illumination-Aware_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_POLAR_A_Portrait_OLAT_Dataset_and_Generative_Framework_for_Illumination-Aware_CVPR_2026_paper.pdf
- Authors: Chen, Zhuo, Yang, Chengqun, Su, Zhuo, Lv, Zheng, Gao, Jingnan, Zhang, Xiaoyuan, Yang, Xiaokang, Yan, Yichao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1539 - POLAR - A Portrait OLAT Dataset and Generative Framework for Illumination-Aware Face Modeling]]

## Concepts

- [[concepts/inverse-rendering|Inverse Rendering]]

## Abstract

Face relighting aims to synthesize realistic portraits under novel illumination while preserving
identity and geometry. However, progress remains constrained by the limited availability of
large-scale, physically consistent illumination data. To address this, we introduce POLAR, a
large-scale and physically calibrated One-Light-at-a-Time (OLAT) dataset containing over 200
subjects captured under 156 lighting directions, multiple views, and diverse expressions. Building
upon POLAR, we develop a flow-based generative model POLARNet that predicts per-light OLAT responses
from a single portrait, capturing fine-grained and direction-aware illumination effects while
preserving facial identity. Unlike diffusion or background-conditioned methods that rely on
statistical or contextual cues, our formulation models illumination as a continuous, physically
interpretable transformation between lighting states, enabling scalable and controllable relighting.
Together, POLAR and POLARNet form a unified illumination learning framework that links real data,
generative synthesis, and physically grounded relighting, establishing a self-sustaining
"chicken-and-egg" cycle for scalable and reproducible portrait illumination.

