---
doc_type: short
full_text: sources/3749 - ProgressiveAvatars - Progressive Animatable 3D Gaussian Avatars.md
---

# 3749. ProgressiveAvatars: Progressive Animatable 3D Gaussian Avatars

**Source type:** CVPR 2026 accepted paper
**Paper title:** ProgressiveAvatars: Progressive Animatable 3D Gaussian Avatars
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_ProgressiveAvatars_Progressive_Animatable_3D_Gaussian_Avatars_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_ProgressiveAvatars_Progressive_Animatable_3D_Gaussian_Avatars_CVPR_2026_paper.pdf

## Abstract-backed summary

In practical real-time XR and telepresence applications, network and computing resources fluctuate
frequently. Therefore, a progressive 3D representation is needed. To this end, we propose
ProgressiveAvatars, a progressive avatar representation built on a hierarchy of 3D Gaussians grown
by adaptive implicit subdivision on a template mesh. 3D Gaussians are defined in face-local
coordinates to remain animatable under varying expressions and head motion across multiple detail
levels. The hierarchy expands when screen-space signals indicate a lack of detail, allocating
resources to important areas. Leveraging importance ranking, Progressive-Avatars supports
incremental loading and rendering, adding new Gaussians as they arrive while preserving previous
content, thus achieving smooth quality improvements across varying bandwidths. ProgressiveAvatars
enables progressive delivery and progressive rendering under fluctuating network bandwidth and
varying compute and memory resources.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-human-avatars|3D Human Avatars]]
- [[concepts/animatable-avatars|Animatable Avatars]]

## Source note

- [[sources/3749 - ProgressiveAvatars - Progressive Animatable 3D Gaussian Avatars]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Kaiwen, Cui, Jinkai, Zhang, Juyong

