---
doc_type: short
full_text: sources/1440 - AvatarPointillist - AutoRegressive 4D Gaussian Avatarization.md
---

# 1440. AvatarPointillist: AutoRegressive 4D Gaussian Avatarization

**Source type:** CVPR 2026 accepted paper
**Paper title:** AvatarPointillist: AutoRegressive 4D Gaussian Avatarization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_AvatarPointillist_AutoRegressive_4D_Gaussian_Avatarization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_AvatarPointillist_AutoRegressive_4D_Gaussian_Avatarization_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce AvatarPointillist, a novel framework for generating dynamic 4D Gaussian avatars from a
single portrait image. At the core of our method is a decoder-only Transformer that autoregressively
generates a point cloud for 3D Gaussian Splatting. This sequential approach allows for precise,
adaptive construction, dynamically adjusting point density and the total number of points based on
the subject's complexity. During point generation, the AR model also jointly predicts per-point
binding information, enabling realistic animation. After generation, a dedicated Gaussian decoder
converts the points into complete, renderable Gaussian attributes. We demonstrate that conditioning
the decoder on the latent features from the AR generator enables effective interaction between
stages and markedly improves fidelity. Extensive experiments validate that AvatarPointillist
produces high-quality, photorealistic, and controllable avatars. We believe this autoregressive
formulation represents a new paradigm for avatar generation, and we will release our code to inspire
future research.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/avatar-generation|Avatar Generation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1440 - AvatarPointillist - AutoRegressive 4D Gaussian Avatarization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Hongyu, Wang, Xuan, Wu, Zijian, Wang, Yating, Wan, Ziyu, Ma, Yue, Liu, Runtao, Zhou, Boyao, Shen, Yujun, Chen, Qifeng

