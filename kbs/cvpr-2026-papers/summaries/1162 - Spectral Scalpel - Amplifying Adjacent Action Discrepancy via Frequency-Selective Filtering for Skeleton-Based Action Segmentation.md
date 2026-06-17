---
doc_type: short
full_text: sources/1162 - Spectral Scalpel - Amplifying Adjacent Action Discrepancy via Frequency-Selective Filtering for Skeleton-Based Action Segmentation.md
---

# 1162. Spectral Scalpel: Amplifying Adjacent Action Discrepancy via Frequency-Selective Filtering for Skeleton-Based Action Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spectral Scalpel: Amplifying Adjacent Action Discrepancy via Frequency-Selective Filtering for Skeleton-Based Action Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_Spectral_Scalpel_Amplifying_Adjacent_Action_Discrepancy_via_Frequency-Selective_Filtering_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_Spectral_Scalpel_Amplifying_Adjacent_Action_Discrepancy_via_Frequency-Selective_Filtering_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Skeleton-based Temporal Action Segmentation (STAS) seeks to densely segment and classify diverse
actions within long, untrimmed skeletal motion sequences. However, existing STAS methodologies face
challenges of limited inter-class discriminability and blurred segmentation boundaries, primarily
due to insufficient distinction of spatio-temporal patterns between adjacent actions. To address
these limitations, we propose Spectral Scalpel, a frequency-selective filtering framework aimed at
suppressing shared frequency components between adjacent distinct actions while amplifying their
action-specific frequencies, thereby enhancing inter-action discrepancies and sharpening transition
boundaries. Specifically, Spectral Scalpel employs adaptive multi-scale spectral filters as scalpels
to edit frequency spectra, coupled with a discrepancy loss between adjacent actions serving as the
surgical objective. This design amplifies representational disparities between neighboring actions,
effectively mitigating boundary localization ambiguities and inter-class confusion. Furthermore,
complementing long-term temporal modeling, we introduce a frequency-aware channel mixer to
strengthen channel evolution by aggregating spectra across channels. This work presents a novel
paradigm for STAS that extends conventional spatio-temporal modeling by incorporating
frequency-domain analysis. Extensive experiments on five public datasets demonstrate that Spectral
Scalpel achieves state-of-the-art performance. Code is available at
https://github.com/HaoyuJi/SpecScalpel.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1162 - Spectral Scalpel - Amplifying Adjacent Action Discrepancy via Frequency-Selective Filtering for Skeleton-Based Action Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ji, Haoyu, Chen, Bowen, Yang, Zhihao, Huang, Wenze, Gao, Yu, Liu, Xueting, Ren, Weihong, Wang, Zhiyong, Liu, Honghai

