---
doc_type: short
full_text: sources/1205 - PROFusion - Robust and Accurate Dense Reconstruction Via Camera Pose Regression and Optimization.md
---

# 1205. PROFusion: Robust and Accurate Dense Reconstruction Via Camera Pose Regression and Optimization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PROFusion: Robust and Accurate Dense Reconstruction Via Camera Pose Regression and Optimization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.24236v2
- PDF: https://arxiv.org/pdf/2509.24236v2

## Abstract-backed summary

Real-time dense scene reconstruction during unstable camera motions is crucial for robotics, yet
current RGB-D SLAM systems fail when cameras experience large viewpoint changes, fast motions, or
sudden shaking. Classical optimization-based methods deliver high accuracy but fail with poor
initialization during large motions, while learning-based approaches provide robustness but lack
sufficient accuracy for dense reconstruction. We address this challenge through a combination of
learning-based initialization with optimization-based refinement. Our method employs a camera pose
regression network to predict metric-aware relative poses from consecutive RGB-D frames, which serve
as reliable starting points for a randomized optimization algorithm that further aligns depth images
with the scene geometry. Extensive experiments demonstrate promising results: our approach
outperforms the best competitor on challenging benchmarks, while maintaining comparable accuracy on
stable motion sequences. The system operates in real-time, showcasing that combining simple and
principled techniques can achieve both robustness for unstable motions and accuracy for dense
reconstruction. Code released: https://github.com/siyandong/PROFusion.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/requires-accurate|Requires Accurate]]

## Source note

- [[sources/1205 - PROFusion - Robust and Accurate Dense Reconstruction Via Camera Pose Regression and Optimization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Siyan Dong, Zijun Wang, Lulu Cai, Yi Ma, Yanchao Yang

