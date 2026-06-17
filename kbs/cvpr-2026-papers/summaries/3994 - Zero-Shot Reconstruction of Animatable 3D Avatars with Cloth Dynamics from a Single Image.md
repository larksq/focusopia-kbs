---
doc_type: short
full_text: sources/3994 - Zero-Shot Reconstruction of Animatable 3D Avatars with Cloth Dynamics from a Single Image.md
---

# 3994. Zero-Shot Reconstruction of Animatable 3D Avatars with Cloth Dynamics from a Single Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** Zero-Shot Reconstruction of Animatable 3D Avatars with Cloth Dynamics from a Single Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kwon_Zero-Shot_Reconstruction_of_Animatable_3D_Avatars_with_Cloth_Dynamics_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kwon_Zero-Shot_Reconstruction_of_Animatable_3D_Avatars_with_Cloth_Dynamics_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing single-image 3D human avatar methods primarily rely on rigid joint transformations,
limiting their ability to model realistic cloth dynamics. We present DynaAvatar, a zero-shot
framework that reconstructs animatable 3D human avatars with motion-dependent cloth dynamics from a
single image. Trained on large-scale multi-person motion datasets, DynaAvatar employs a
Transformer-based feed-forward architecture that directly predicts dynamic 3D Gaussian deformations
without subject-specific optimization. To overcome the scarcity of dynamic captures, we introduce a
static-to-dynamic knowledge transfer strategy: a Transformer pretrained on large-scale static
captures provides strong geometric and appearance priors, which are efficiently adapted to
motion-dependent deformations through lightweight LoRA fine-tuning on dynamic captures. We further
propose the DynaFlow loss, an optical flow-guided objective that provides reliable motion-direction
geometric cues for cloth dynamics in rendered space. Finally, we reannotate the missing or noisy
SMPL-X fittings in existing dynamic capture datasets, as most public dynamic capture datasets
contain incomplete or unreliable fittings that are unsuitable for training high-quality 3D avatar
reconstruction models. Experiments demonstrate that DynaAvatar produces visually rich and
generalizable animations, outperforming prior methods. Code, pretrained models, and reannotations
will be released.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-human-avatars|3D Human Avatars]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/human-avatar-reconstruction|Human Avatar Reconstruction]]

## Source note

- [[sources/3994 - Zero-Shot Reconstruction of Animatable 3D Avatars with Cloth Dynamics from a Single Image]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kwon, Joohyun, Sim, Geonhee, Moon, Gyeongsik

