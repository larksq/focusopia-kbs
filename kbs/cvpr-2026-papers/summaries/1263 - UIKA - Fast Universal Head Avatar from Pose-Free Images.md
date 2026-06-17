---
doc_type: short
full_text: sources/1263 - UIKA - Fast Universal Head Avatar from Pose-Free Images.md
---

# 1263. UIKA: Fast Universal Head Avatar from Pose-Free Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** UIKA: Fast Universal Head Avatar from Pose-Free Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_UIKA_Fast_Universal_Head_Avatar_from_Pose-Free_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_UIKA_Fast_Universal_Head_Avatar_from_Pose-Free_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

We present UIKA, a feed-forward animatable Gaussian head model from an arbitrary number of pose-free
inputs, including a single image, multi-view captures, and smartphone-captured videos. Unlike the
traditional avatar method, which requires a studio-level multi-view capture system and reconstructs
a human-specific model through a long-time optimization process, we rethink the task through the
lenses of model representation, network design, and data preparation. First, we introduce a
UV-guided avatar modeling strategy, in which each input image is associated with a pixel-wise facial
correspondence estimation. Such correspondence estimation allows us to reproject each valid pixel
color from screen space to UV space, which is independent of camera pose and character expression.
Furthermore, we design learnable UV tokens on which the attention mechanism can be applied at both
the screen and UV levels. The learned UV tokens can be decoded into canonical Gaussian attributes
using aggregated UV information from all input views. To train our large avatar model, we
additionally prepare a large-scale, identity-rich synthetic training dataset. Our method
significantly outperforms existing approaches in both monocular and multi-view settings. See more
details in our project page: https://zijian-wu.github.io/uika-page/.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/human-avatar-reconstruction|Human Avatar Reconstruction]]
- [[concepts/human-avatars|Human Avatars]]

## Source note

- [[sources/1263 - UIKA - Fast Universal Head Avatar from Pose-Free Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Zijian, Zhou, Boyao, Hu, Liangxiao, Liu, Hongyu, Sun, Yuan, Wang, Xuan, Cao, Xun, Shen, Yujun, Zhu, Hao

