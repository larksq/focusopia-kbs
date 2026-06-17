---
doc_type: short
full_text: sources/3275 - RelightAnyone - A Generalized Relightable 3D Gaussian Head Model.md
---

# 3275. RelightAnyone: A Generalized Relightable 3D Gaussian Head Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** RelightAnyone: A Generalized Relightable 3D Gaussian Head Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_RelightAnyone_A_Generalized_Relightable_3D_Gaussian_Head_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_RelightAnyone_A_Generalized_Relightable_3D_Gaussian_Head_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has become a standard approach to reconstruct and render photorealistic
3D head avatars. A major challenge is to relight the avatars to match any scene illumination. For
high quality relighting, existing methods require subjects to be captured under complex
time-multiplexed illumination, such as one-light-at-a-time (OLAT). We propose a new generalized
relightable 3D Gaussian head model that can relight any subject observed in a single- or multi-view
images without requiring OLAT data for that subject. Our core idea is to learn a mapping from
flat-lit 3DGS avatars to corresponding relightable Gaussian parameters for that avatar. Our model
consists of two stages: a first stage that models flat-lit 3DGS avatars without OLAT lighting, and a
second stage that learns the mapping to physically-based reflectance parameters for high-quality
relighting. This two-stage design allows us to train the first stage across diverse existing
multi-view datasets without OLAT lighting ensuring cross-subject generalization, where we learn a
dataset-specific lighting code for self-supervised lighting alignment. Subsequently, the second
stage can be trained on a significantly smaller dataset of subjects captured under OLAT
illumination. Together, this allows our method to generalize well and relight any subject from the
first stage as if we had captured them under OLAT lighting. Furthermore, we can fit our model to
unseen subjects from as little as a single image, allowing several applications in novel view
synthesis and relighting for digital avatars.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3275 - RelightAnyone - A Generalized Relightable 3D Gaussian Head Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yingyan, 0000-0002-8076-1947, Studios, Rao, Pramod, Weiss, Sebastian, blank, Studios, Zoss, Gaspard, blank, Studios, Gross, Markus, Studios,, blank, ETH Zurich, Theobalt, Christian, Habermann, Marc, Bradley, Derek, blank, Studios

