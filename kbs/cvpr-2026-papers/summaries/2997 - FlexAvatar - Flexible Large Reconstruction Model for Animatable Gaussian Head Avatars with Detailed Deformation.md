---
doc_type: short
full_text: sources/2997 - FlexAvatar - Flexible Large Reconstruction Model for Animatable Gaussian Head Avatars with Detailed Deformation.md
---

# 2997. FlexAvatar: Flexible Large Reconstruction Model for Animatable Gaussian Head Avatars with Detailed Deformation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlexAvatar: Flexible Large Reconstruction Model for Animatable Gaussian Head Avatars with Detailed Deformation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_FlexAvatar_Flexible_Large_Reconstruction_Model_for_Animatable_Gaussian_Head_Avatars_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_FlexAvatar_Flexible_Large_Reconstruction_Model_for_Animatable_Gaussian_Head_Avatars_CVPR_2026_paper.pdf

## Abstract-backed summary

We present FlexAvatar, a flexible large reconstruction model for high-fidelity 3D head avatars with
detailed dynamic deformation from single or sparse images, without requiring camera poses or
expression labels. It leverages a transformer-based reconstruction model with structured head query
tokens as a canonical anchor to aggregate flexible input-number-agnostic, camera-pose-free and
expression-free inputs into a robust canonical 3D representation. For detailed dynamic deformation,
we introduce a lightweight UNet decoder conditioned on UV-space position maps, which can produce
detailed expression-dependent deformations in real time. To better capture rare but critical
expressions like wrinkles and bared teeth, we also adopt a data distribution adjustment strategy
during training to balance the distribution of these expressions in the training set. Moreover, a
lightweight 10-second refinement can further enhance identity-specific details in extreme identities
without affecting deformation quality. Extensive experiments demonstrate that our FlexAvatar
achieves superior 3D consistency, detailed dynamic realism compared with previous methods, providing
a practical solution for animatable 3D avatar creation.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/2997 - FlexAvatar - Flexible Large Reconstruction Model for Animatable Gaussian Head Avatars with Detailed Deformation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Cheng, Su, Zhuo, Wang, Liao, Guo, Chen, Li, Zhaohu, Long, Chengjiang, Lv, Zheng, Sun, Jingxiang, Zhang, Chenyangguang, Liu, Yebin

