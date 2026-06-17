---
doc_type: short
full_text: sources/3463 - GS-ASM - 2DGS-Supervised Active Stereo Matching.md
---

# 3463. GS-ASM: 2DGS-Supervised Active Stereo Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** GS-ASM: 2DGS-Supervised Active Stereo Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_GS-ASM_2DGS-Supervised_Active_Stereo_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_GS-ASM_2DGS-Supervised_Active_Stereo_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Due to the lack of ground truth, existing methods of active stereo matching generally employ fully
self-supervised learning to produce precise depth estimates. Although they can achieve promising
results, their performance still has a noticeable gap compared with supervised models. To fill this
gap, we propose a novel framework that synthesizes proxy labels to enable supervised training of
deep active stereo networks without requiring any ground-truth depth. To expand the training data
and generate disparity proxy labels, we develop an active 2D Gaussian Splatting (2DGS)-based
synthesis method that explicitly models the scene geometry and the projected active pattern.
Furthermore, to balance the varying contributions of different supervisions during training, we
design a hybrid supervision regularization strategy that dynamically adjusts the loss weights to
achieve stable optimization. We also contribute a real-world dataset captured by a handheld
RealSense camera, along with our active 2DGS model, which facilitates future research on active
stereo matching. Extensive qualitative and quantitative experiments demonstrate that our method
achieves state-of-the-art performance on active stereo matching task. The code and dataset will be
publicly released.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/3463 - GS-ASM - 2DGS-Supervised Active Stereo Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Zhengling, Lu, Rongfeng, Chen, Quan, Zeng, Longjian, Lu, Ming, Sun, Yaoqi, Chen, Yahong, Ji, Baofeng, Yan, Chenggang

