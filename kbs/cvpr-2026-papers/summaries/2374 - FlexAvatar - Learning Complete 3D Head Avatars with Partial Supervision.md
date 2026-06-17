---
doc_type: short
full_text: sources/2374 - FlexAvatar - Learning Complete 3D Head Avatars with Partial Supervision.md
---

# 2374. FlexAvatar: Learning Complete 3D Head Avatars with Partial Supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlexAvatar: Learning Complete 3D Head Avatars with Partial Supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kirschstein_FlexAvatar_Learning_Complete_3D_Head_Avatars_with_Partial_Supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kirschstein_FlexAvatar_Learning_Complete_3D_Head_Avatars_with_Partial_Supervision_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce FlexAvatar, a method for creating high-quality and complete 3D head avatars from a
single image. A core challenge lies in the limited availability of multi-view data and the tendency
of monocular training to yield incomplete 3D head reconstructions. We identify the root cause of
this issue as the entanglement between driving signal and target viewpoint when learning from
monocular videos. To address this, we propose a transformer-based 3D portrait animation model with
learnable data source tokens, so-called bias sinks, which enables unified training across monocular
and multi-view datasets. This design leverages the strengths of both data sources during inference:
strong generalization from monocular data and full 3D completeness from multi-view supervision.
Furthermore, our training procedure yields a smooth latent avatar space that facilitates identity
interpolation and flexible fitting to an arbitrary number of input observations. In extensive
evaluations on single-view, few-shot, and monocular avatar creation tasks, we verify the efficacy of
FlexAvatar. Many existing methods struggle with view extrapolation while FlexAvatar generates
complete 3D head avatars with realistic facial animations.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/talking-head-generation|Talking Head Generation]]

## Source note

- [[sources/2374 - FlexAvatar - Learning Complete 3D Head Avatars with Partial Supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kirschstein, Tobias, Giebenhain, Simon, Nießner, Matthias

