---
doc_type: short
full_text: sources/0670 - HumanBA - Human-Aware Bundle Adjustment via Global Human-Camera Decoupling.md
---

# 0670. HumanBA: Human-Aware Bundle Adjustment via Global Human-Camera Decoupling

**Source type:** CVPR 2026 accepted paper
**Paper title:** HumanBA: Human-Aware Bundle Adjustment via Global Human-Camera Decoupling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_HumanBA_Human-Aware_Bundle_Adjustment_via_Global_Human-Camera_Decoupling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_HumanBA_Human-Aware_Bundle_Adjustment_via_Global_Human-Camera_Decoupling_CVPR_2026_paper.pdf

## Abstract-backed summary

Recovering global human and camera motion from monocular video is essential for world-coordinate
human reconstruction but remains challenging due to entangled motions in image space. Traditional
SLAM methods estimate monocular camera motion but fail in scenes dominated by foreground objects
such as humans. A common workaround is to mask out dynamic objects, yet this approach becomes
brittle when humans occupy most of the view or the background is too noisy, leading to unstable
tracking and loss of constraints. This paper takes the opposite stance and reintegrates human motion
as informative landmarks. We introduce HumanBA, a human-aware bundle adjustment framework that
transforms dynamic humans into usable constraints via motion decoupling. HumanBA subtracts the
human-induced component from observed joint trajectories, isolating a camera-induced (pseudo-static)
component that can be safely incorporated into bundle adjustment alongside background features. To
mitigate noise in global human estimates, HumanBA applies motion refinements and motion-aware
reliability weighting. Across EMDB and SLOPER4D benchmarks, we show consistent improvements on
camera pose estimation and reduce global human reconstruction error, demonstrating the benefits of
treating humans as dynamic yet informative landmarks. Our code is available at
https://github.com/MartaYang/HumanBA.

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/0670 - HumanBA - Human-Aware Bundle Adjustment via Global Human-Camera Decoupling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Fengyuan, Sur, Tanuj, Tse, Tze Ho Elden, Yao, Angela

