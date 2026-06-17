---
doc_type: short
full_text: sources/2491 - EfficientVPR - Toward Efficient Visual Place Recognition via Scene-Aware Prompt Tuning and Adaptive Feature Enhancement.md
---

# 2491. EfficientVPR: Toward Efficient Visual Place Recognition via Scene-Aware Prompt Tuning and Adaptive Feature Enhancement

**Source type:** CVPR 2026 accepted paper
**Paper title:** EfficientVPR: Toward Efficient Visual Place Recognition via Scene-Aware Prompt Tuning and Adaptive Feature Enhancement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_EfficientVPR_Toward_Efficient_Visual_Place_Recognition_via_Scene-Aware_Prompt_Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_EfficientVPR_Toward_Efficient_Visual_Place_Recognition_via_Scene-Aware_Prompt_Tuning_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual place recognition (VPR) faces critical challenges in handling extreme environmental
variations while meeting the computational constraints of practical applications. Current methods
predominantly address these challenges by either scaling up model capacity or employing
computationally intensive reranking stages, creating a significant efficiency bottleneck. To
overcome this limitation, we propose EfficientVPR, a lightweight one-stage framework that achieves
speed-accuracy trade-offs through two key innovations: i) a scene-aware visual prompt tuning method
which adapts pretrained features with less parameters while dynamically adjusting to sample-specific
characteristics, and ii) an instance-dependent key local feature enhancement module that further
reinforces discriminative regions. Comprehensive evaluations on Pitts250k, MSLS, Eynsham, AmsterTime
and SVOX demonstrate that our method establishes a new SOTA for DINOv2-small models by outperforming
all same-scale competitors, and delivers a 73x speedup with 60% lower-dimensional features while
maintaining competitive (within 2.5% average R@1 gap) against the SOTA DINOv2-large-based two-stage
method. Our code will be available at https://github.com/WiniTang/EfficientVPR.

## Key concepts

- [[concepts/geolocalization|Geolocalization]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/2491 - EfficientVPR - Toward Efficient Visual Place Recognition via Scene-Aware Prompt Tuning and Adaptive Feature Enhancement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Wenjing, Yang, Chuanguang, An, Zhulin, Huang, Libo, Diao, Boyu, Xu, Yongjun

