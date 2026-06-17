---
doc_type: short
full_text: sources/1297 - ORBIT - Benchmarking SfM in the Wild with 360deg Video.md
---

# 1297. ORBIT: Benchmarking SfM in the Wild with 360deg Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** ORBIT: Benchmarking SfM in the Wild with 360deg Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sabour_ORBIT_Benchmarking_SfM_in_the_Wild_with_360deg_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sabour_ORBIT_Benchmarking_SfM_in_the_Wild_with_360deg_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Structure-from-Motion (SfM) is a cornerstone of 3D perception, yet current methods often fail when
applied to complex videos involving challenging camera motions or dynamic scenes.Compounding the
problem, the field lacks reliable ground-truth benchmarks for such difficult scenarios, making it
hard to gauge real-world progress, or pinpoint where improvements are most needed.To address this
gap, we introduce a new benchmark for evaluating camera pose estimation.Our key insight is to
leverage online panoramic 360deg as a source of data from which to construct challenging clips,
while still enabling robust ground-truth trajectory recovery.The panoramic nature of these videos
provides richer visual context for tracking camera motion, even when parts of the view are affected
by blur, motion, or dynamic objects.By tracking camera motion across full 360deg videos, we crop and
reproject selected portions to generate perspective-view clips that serve as our
benchmark---ORBIT---a diverse collection of 100 video clips.Experiments show that COLMAP and other
state-of-the-art SfM methods struggle to accurately estimate camera positions on our benchmark,
indicating that it remains a challenging and open problem space for future research.As a result,
ORBIT provides a valuable testbed where researchers can meaningfully compete and measure progress on
truly challenging, real-world SfM problems.

## Key concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/1297 - ORBIT - Benchmarking SfM in the Wild with 360deg Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sabour, Sara, Tucker, Richard, Brubaker, Marcus, Saxena, Saurabh, Hur, Junhwa, Tagliasacchi, Andrea, Sun, Deqing, Fleet, David J., Szeliski, Richard, Snavely, Noah

