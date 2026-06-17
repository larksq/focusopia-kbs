---
doc_type: short
full_text: sources/1457 - Unblur-SLAM - Dense Neural SLAM for Blurry Inputs.md
---

# 1457. Unblur-SLAM: Dense Neural SLAM for Blurry Inputs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unblur-SLAM: Dense Neural SLAM for Blurry Inputs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Unblur-SLAM_Dense_Neural_SLAM_for_Blurry_Inputs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Unblur-SLAM_Dense_Neural_SLAM_for_Blurry_Inputs_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Unblur-SLAM, an RGB SLAM pipeline for sharp 3D reconstruction from blurred image inputs.
In contrast to previous work, our approach is able to handle different types of blur and
demonstrates state-of-the-art performance in the presence of both motion blur and defocus blur.
Moreover, we adjust the computation effort with the amount of blur in the input image.As a first
stage, our method uses a feed-forward image deblurring model for which we propose a suitable
training scheme that can improve both tracking and mapping modules.Frames that are successfully
deblurred by the feed-forward network obtain refined poses and depth through local-global multi-view
optimization and loop closure. Frames that fail the first stage deblurring are directly modeled
through the global 3DGS representation and an additional blur network to model multiple blurred
sub-frames and simulate the blur formation process in 3D space, thereby learning sharp details and
refined sub-frame poses.Experiments on several real-world datasets demonstrate consistent
improvements in both pose estimation and sharp reconstruction results of geometry and texture.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/1457 - Unblur-SLAM - Dense Neural SLAM for Blurry Inputs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Qi, Rozumny, Denis, Girlanda, Francesco, Karaoglu, Sezer, Pollefeys, Marc, Gevers, Theo, Oswald, Martin R.

