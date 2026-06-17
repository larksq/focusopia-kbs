---
doc_type: short
full_text: sources/1245 - No Calibration, No Depth, No Problem - Cross-Sensor View Synthesis with 3D Consistency.md
---

# 1245. No Calibration, No Depth, No Problem: Cross-Sensor View Synthesis with 3D Consistency

**Source type:** CVPR 2026 accepted paper
**Paper title:** No Calibration, No Depth, No Problem: Cross-Sensor View Synthesis with 3D Consistency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_No_Calibration_No_Depth_No_Problem_Cross-Sensor_View_Synthesis_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_No_Calibration_No_Depth_No_Problem_Cross-Sensor_View_Synthesis_with_CVPR_2026_paper.pdf

## Abstract-backed summary

We present the first study of cross-sensor view synthesis across different modalities. We examine a
practical, fundamental, yet widely overlooked problem: getting aligned RGB-X data, where most RGB-X
prior work assumes such pairs exist and focuses on modality fusion, but it empirically requires huge
engineering effort in calibration. We propose a match-densify-consolidate method. First, we perform
RGB-X image matching followed by guided point densification. Using the proposed confidence-aware
densification and self-matching filtering, we attain better view synthesis and later consolidate
them in 3D Gaussian Splatting (3DGS). Our method uses no 3D priors for X-sensor and only assumes
nearly no-cost COLMAP for RGB. We aim to remove the cumbersome calibration for various RGB-X sensors
and advance the popularity of cross-sensor learning by a scalable solution that breaks through the
bottleneck in large-scale real-world RGB-X data collection.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1245 - No Calibration, No Depth, No Problem - Cross-Sensor View Synthesis with 3D Consistency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Cho-Ying, Huang, Zixun, Huang, Xinyu, Ren, Liu

