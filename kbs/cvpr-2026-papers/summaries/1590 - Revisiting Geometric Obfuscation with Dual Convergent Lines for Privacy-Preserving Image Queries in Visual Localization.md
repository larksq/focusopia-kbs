---
doc_type: short
full_text: sources/1590 - Revisiting Geometric Obfuscation with Dual Convergent Lines for Privacy-Preserving Image Queries in Visual Localization.md
---

# 1590. Revisiting Geometric Obfuscation with Dual Convergent Lines for Privacy-Preserving Image Queries in Visual Localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting Geometric Obfuscation with Dual Convergent Lines for Privacy-Preserving Image Queries in Visual Localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Revisiting_Geometric_Obfuscation_with_Dual_Convergent_Lines_for_Privacy-Preserving_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Revisiting_Geometric_Obfuscation_with_Dual_Convergent_Lines_for_Privacy-Preserving_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Privacy-Preserving Image Queries (PPIQ) are an emerging mechanism for cloud-based visual
localization, enabling pose estimation from obfuscated features instead of private images or raw
keypoints. However, the main approaches for PPIQ, primarily geometry-based and segmentation-based
obfuscation, both suffer from vulnerabilities to recent privacy attacks. In particular, a
fundamental limitation of geometry-based obfuscation is that the spatial distribution of obfuscated
neighboring lines still effectively surrounds the original keypoint location, providing exploitable
cues for recovering the original points. We revisit this geometric paradigm and introduce Dual
Convergent Lines (DCL), a novel keypoint obfuscation method demonstrating strong resilience against
such attack. DCL places two fixed anchors on a central partition line and lifts each keypoint to a
line originating from one of them, with the active anchor determined by the keypoint's location.
This arrangement invalidates the geometry-recovery attack by making its optimization ill-posed:
Neighboring lines either misleadingly converge to one anchor, yielding a trivial solution, or become
near-parallel at the partition boundary, yielding an unstable high-variance solution. Both outcomes
thwart point recovery. DCL is also compatible with an existing line-based solver, enabling
deployment in traditional localization pipelines. Experiments on both indoor and large-scale outdoor
datasets demonstrate DCL's robustness against privacy attacks, efficiency, and scalability, while
achieving practical localization performance.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/visual-grounding|Visual Grounding]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/1590 - Revisiting Geometric Obfuscation with Dual Convergent Lines for Privacy-Preserving Image Queries in Visual Localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Jeonggon, Moon, Heejoon, Hong, Je Hyeong

