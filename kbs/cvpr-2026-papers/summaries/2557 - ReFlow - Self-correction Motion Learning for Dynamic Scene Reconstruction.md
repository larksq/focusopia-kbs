---
doc_type: short
full_text: sources/2557 - ReFlow - Self-correction Motion Learning for Dynamic Scene Reconstruction.md
---

# 2557. ReFlow: Self-correction Motion Learning for Dynamic Scene Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReFlow: Self-correction Motion Learning for Dynamic Scene Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_ReFlow_Self-correction_Motion_Learning_for_Dynamic_Scene_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_ReFlow_Self-correction_Motion_Learning_for_Dynamic_Scene_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We present ReFlow, a unified framework for monocular dynamic scene reconstruction that learns 3D
motion in a novel self-correction manner from raw video. Existing methods often suffer from
incomplete scene initialization for dynamic regions, leading to unstable reconstruction and motion
estimation, which often resorts to external dense motion guidance such as pre-computed optical flow
to further stabilize and constrain the reconstruction of dynamic components. However, this
introduces additional complexity and potential error propagation.To address these issues, ReFlow
integrates a Complete Canonical Space Construction module for enhanced initialization of both static
and dynamic regions, and a Separation-Based Dynamic Scene Modeling module that decouples static and
dynamic components for targeted motion supervision.The core of ReFlow is a novel self-correction
flow matching mechanism, consisting of Full Flow Matching to align 3D scene flow with time-varying
2D observations, and Camera Flow Matching to enforce multi-view consistency for static objects.
Together, these modules enable robust and accurate dynamic scene reconstruction.Extensive
experiments across diverse scenarios demonstrate that ReFlow achieves superior reconstruction
quality and robustness, establishing a novel self-correction paradigm for monocular 4D
reconstruction.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/2557 - ReFlow - Self-correction Motion Learning for Dynamic Scene Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Yanzhe, Zhu, Ruijie, Chang, Hanzhi, Li, Zhuoyuan, Lu, Jiahao, Zhang, Tianzhu

