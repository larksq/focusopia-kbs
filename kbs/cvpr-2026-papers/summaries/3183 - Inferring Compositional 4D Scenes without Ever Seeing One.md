---
doc_type: short
full_text: sources/3183 - Inferring Compositional 4D Scenes without Ever Seeing One.md
---

# 3183. Inferring Compositional 4D Scenes without Ever Seeing One

**Source type:** CVPR 2026 accepted paper
**Paper title:** Inferring Compositional 4D Scenes without Ever Seeing One
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gokmen_Inferring_Compositional_4D_Scenes_without_Ever_Seeing_One_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gokmen_Inferring_Compositional_4D_Scenes_without_Ever_Seeing_One_CVPR_2026_paper.pdf

## Abstract-backed summary

Scenes in the real world are often composed of several static and dynamic objects. Capturing their
4-dimensional structures, composition and spatio-temporal configuration in-the-wild, though
extremely interesting, is equally hard.Therefore, existing works often focus on one object at a
time, while relying on some category-specific parametric shape model for dynamic objects. This can
lead to inconsistent scene configurations, in addition to being limited to the modeled object
categories. We propose COM4D (Compositional 4D), a method that consistently and jointly predicts the
structure and spatio-temporal configuration of 4D/3D objects using only static multi-object or
dynamic single object supervision. We achieve this by a carefully designed training of spatial and
temporal attentions on 2D video input. The training is disentangled into learning from object
compositions on the one hand, and single object dynamics throughout the video on the other, thus
completely avoiding reliance on 4D compositional training data.At inference time, our proposed
attention mixing mechanism combines these independently learned attentions, without requiring any 4D
composition examples.By alternating between spatial and temporal reasoning, COM4D reconstructs
complete and persistent 4D scenes with multiple interacting objects directly from monocular
videos.COM4D provides state-of-the-art results in existing separate problems of 4D object and
composed 3D reconstruction despite being purely data-driven.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]

## Source note

- [[sources/3183 - Inferring Compositional 4D Scenes without Ever Seeing One]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gökmen, Ahmet Berke, Chhatkuli, Ajad, Van Gool, Luc, Paudel, Danda Pani

