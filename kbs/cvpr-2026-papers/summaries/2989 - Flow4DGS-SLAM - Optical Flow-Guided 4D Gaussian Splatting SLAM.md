---
doc_type: short
full_text: sources/2989 - Flow4DGS-SLAM - Optical Flow-Guided 4D Gaussian Splatting SLAM.md
---

# 2989. Flow4DGS-SLAM: Optical Flow-Guided 4D Gaussian Splatting SLAM

**Source type:** CVPR 2026 accepted paper
**Paper title:** Flow4DGS-SLAM: Optical Flow-Guided 4D Gaussian Splatting SLAM
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Flow4DGS-SLAM_Optical_Flow-Guided_4D_Gaussian_Splatting_SLAM_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Flow4DGS-SLAM_Optical_Flow-Guided_4D_Gaussian_Splatting_SLAM_CVPR_2026_paper.pdf

## Abstract-backed summary

Handling the dynamic environments is a significant research challenge in Visual Simultaneous
Localization and Mapping (SLAM). Recent research combines 3D Gaussian Splatting (3DGS) with SLAM to
achieve both robust camera pose estimation and photorealistic renderings. However, using SLAM to
efficiently reconstruct both static and dynamic regions remains challenging. In this work, we
propose an efficient framework for dynamic 3DGS SLAM guided by optical flow. Using the input depth
and prior optical flow, we first propose a category-agnostic motion mask generation strategy by
fitting a camera ego-motion model to decompose the optical flow. This module separates dynamic and
static Gaussians and simultaneously provides flow-guided camera pose initialization. We boost the
training speed of dynamic 3DGS by explicitly modeling their temporal centers at keyframes. These
centers are propagated using 3D scene flow priors and are dynamically initialized with an adaptive
insertion strategy. Alongside this, we model the temporal opacity and rotation using a Gaussian
Mixture Model (GMM) to adaptively learn the complex dynamics. The empirical results demonstrate our
state-of-the-art performance in tracking, dynamic reconstruction, and training efficiency. Our code
will be made publicly available upon paper acceptance.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/2989 - Flow4DGS-SLAM - Optical Flow-Guided 4D Gaussian Splatting SLAM]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yunsong, Lee, Gim Hee

