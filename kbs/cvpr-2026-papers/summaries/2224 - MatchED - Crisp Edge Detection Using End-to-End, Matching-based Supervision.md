---
doc_type: short
full_text: sources/2224 - MatchED - Crisp Edge Detection Using End-to-End, Matching-based Supervision.md
---

# 2224. MatchED: Crisp Edge Detection Using End-to-End, Matching-based Supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** MatchED: Crisp Edge Detection Using End-to-End, Matching-based Supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cetinkaya_MatchED_Crisp_Edge_Detection_Using_End-to-End_Matching-based_Supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cetinkaya_MatchED_Crisp_Edge_Detection_Using_End-to-End_Matching-based_Supervision_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating crisp, i.e., one-pixel-wide, edge maps remains one of the fundamental challenges in edge
detection, affecting both traditional and learning-based methods. To obtain crisp edges, most
existing approaches rely on two hand-crafted post-processing algorithms, Non-Maximum Suppression
(NMS) and skeleton-based thinning, which are non-differentiable and hinder end-to-end optimization.
Moreover, all existing crisp edge detection methods still depend on such post-processing to achieve
satisfactory results. To address this limitation, we propose MatchED, a lightweight, only 21K
additional parameters, and plug-and-play matching-based supervision module that can be appended to
any edge detection model for joint end-to-end learning of crisp edges. At each training iteration,
MatchED performs one-to-one matching between predicted and ground-truth edges based on spatial
distance and confidence, ensuring consistency between training and testing protocols. Extensive
experiments on four popular datasets demonstrate that integrating MatchED substantially improves the
performance of existing edge detection models. In particular, MatchED increases the Average
Crispness (AC) metric by up to 2--4x compared to baseline models. Under the crispness-emphasized
evaluation (CEval), MatchED further boosts baseline performance by up to 20--35% in ODS and achieves
similar gains in OIS and AP, achieving SOTA performance that matches or surpasses standard
post-processing for the first time. Code is available at https://cvpr26-matched.github.io.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/2224 - MatchED - Crisp Edge Detection Using End-to-End, Matching-based Supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cetinkaya, Bedrettin, Kalkan, Sinan, Akbas, Emre

