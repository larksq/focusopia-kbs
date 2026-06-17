---
doc_type: short
full_text: sources/2584 - TESO - Online Tracking of Essential Matrix by Stochastic Optimization.md
---

# 2584. TESO: Online Tracking of Essential Matrix by Stochastic Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** TESO: Online Tracking of Essential Matrix by Stochastic Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Moravec_TESO_Online_Tracking_of_Essential_Matrix_by_Stochastic_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Moravec_TESO_Online_Tracking_of_Essential_Matrix_by_Stochastic_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Maintaining long-term accuracy of stereo camera calibration parameters is important for autonomous
systems' perception. This work proposes Online Tracking of Essential Matrix by Stochastic
Optimization (TESO). The core mechanisms of TESO are: 1) a robust loss function based on kernel
correlation over tentative correspondences, 2) an adaptive online stochastic optimization on the
essential manifold. TESO has low CPU and memory requirements, relies on a few hyperparameters, and
eliminates the need for data-driven training, enabling the usage in resource-constrained online
perception systems. We evaluated the influence of TESO on geometric precision, rectification
quality, and stereo depth consistency. On the large-scale MAN TruckScenes dataset, TESO tracks
rotational calibration drift with 0.12 deg precision in the Y-axis-critical for stereo
accuracy-while the X- and Z-axes are five times more precise. Tracking applied to sequences with
simulated drift shows similar precision with respect to the reference as tracking applied to
no-drift sequences, indicating the tracker is unbiased. On the KITTI dataset, TESO revealed
systematic inconsistencies in extrinsic parameters across stereo pairs, confirming previous
published findings. We verified that intrinsic decalibration affected these errors, as evidenced by
the conflicting behavior of the rectification and depth metrics. After correcting the reference
calibration, TESO improved its rotation precision around the Y-axis 20 times to 0.025 deg and its
depth accuracy 50 times. Despite its lightweight design, direct optimization of the proposed TESO
loss function alone achieves accuracy comparable to that of neural network-based single-frame
methods.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/2584 - TESO - Online Tracking of Essential Matrix by Stochastic Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Moravec, Jaroslav, Sara, Radim, Sugimoto, Akihiro

