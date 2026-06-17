---
doc_type: source
venue: CVPR 2026
paper_index: 1963
---

# 1963. FluoCLIP: Stain-Aware Focus Quality Assessment in Fluorescence Microscopy

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_FluoCLIP_Stain-Aware_Focus_Quality_Assessment_in_Fluorescence_Microscopy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_FluoCLIP_Stain-Aware_Focus_Quality_Assessment_in_Fluorescence_Microscopy_CVPR_2026_paper.pdf
- Authors: Park, Hyejin, Yoon, Jiwon, Park, Sumin, Kim, Suree, Jang, Sinae, Lee, Eunsoo, Kang, Dongmin, Min, Dongbo
- Local PDF: not downloaded

## Linked summary

- [[summaries/1963 - FluoCLIP - Stain-Aware Focus Quality Assessment in Fluorescence Microscopy]]

## Concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Accurate focus quality assessment (FQA) in fluorescence microscopy is challenging due to
stain-dependent optical variations that induce heterogeneous focus behavior across images. Existing
methods, however, treat focus quality as a stain-agnostic problem, assuming a shared global
ordering. We formulate stain-aware FQA for fluorescence microscopy, showing that focus-rank
relationships vary substantially across stains due to stain-dependent imaging characteristics and
invalidate this assumption. To support this formulation, we introduce FluoMix, the first dataset for
stain-aware FQA spanning multiple tissues, fluorescent stains, and focus levels. We further propose
FluoCLIP, a two-stage vision-language framework that grounds stain semantics and enables
stain-conditioned ordinal reasoning for focus prediction, effectively decoupling stain
representation from ordinal structure. By explicitly modeling stain-dependent focus behavior,
FluoCLIP consistently outperforms both conventional FQA methods and recent vision-language
baselines, demonstrating strong generalization across diverse fluorescence microscopy conditions.
Code and dataset are publicly available at https://fluoclip.github.io/.

