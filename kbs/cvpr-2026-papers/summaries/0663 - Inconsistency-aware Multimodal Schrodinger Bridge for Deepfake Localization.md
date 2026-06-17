---
doc_type: short
full_text: sources/0663 - Inconsistency-aware Multimodal Schrodinger Bridge for Deepfake Localization.md
---

# 0663. Inconsistency-aware Multimodal Schrodinger Bridge for Deepfake Localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Inconsistency-aware Multimodal Schrodinger Bridge for Deepfake Localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_Inconsistency-aware_Multimodal_Schrodinger_Bridge_for_Deepfake_Localization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_Inconsistency-aware_Multimodal_Schrodinger_Bridge_for_Deepfake_Localization_CVPR_2026_paper.pdf

## Abstract-backed summary

Audio-visual deepfake localization demands interval-level outputs that serve as temporal evidence.
Despite recent progress, symmetric fusion under single-sided or asynchronous forgeries propagates
cross-modal noise, degrading high-precision localization. We present IaMSB, an inconsistency-aware
multimodal Schrodinger Bridge (SB) that jointly estimates cross-modal consistency and performs
interval-level localization. Unlike diffusion models, SB minimizes path-distribution discrepancy and
yields consistency scores without explicit noise injection or denoising. With the Schrodinger Bridge
(SB), IaMSB unifies consistency estimation, cross-modal information selection, and bridge-step
scheduling in one framework. Specifically, a lightweight coarse bridge first proposes candidate
intervals and estimates cross-modal consistency; these statistics select cross-modal witness signals
and allocate bridge steps asymmetrically across modalities. A refinement bridge then performs
step-tuned fusion and outputs refined, time-aligned intervals. IaMSB anticipates single-sided and
asynchronous forgeries and, using bottlenecked cross-modal interaction with step allocation,
suppresses noise transfer, avoids unnecessary iterations. Across benchmarks, IaMSB stabilizes
strict-IoU boundary precision, raising AP@0.95 by 3~10%, and yields improved high-precision
localization, particularly for single-sided forgeries.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/0663 - Inconsistency-aware Multimodal Schrodinger Bridge for Deepfake Localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiong, Jiayu, Wang, Jing, Zhang, Qi, Wang, Wanlong, Xue, Jun

