---
doc_type: short
full_text: sources/3993 - 4D Primitive-Mache - Glueing Primitives for Persistent 4D Scene Reconstruction.md
---

# 3993. 4D Primitive-Mache: Glueing Primitives for Persistent 4D Scene Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** 4D Primitive-Mache: Glueing Primitives for Persistent 4D Scene Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mazur_4D_Primitive-Mache_Glueing_Primitives_for_Persistent_4D_Scene_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mazur_4D_Primitive-Mache_Glueing_Primitives_for_Persistent_4D_Scene_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We present 4DPM, a dynamic reconstruction system that receives a casual monocular RGB video as
input, and outputs a complete and persistent reconstruction of the scene. In other words, we
reconstruct not only the currently visible parts of the scene, but also all previously viewed parts,
which enables replaying the complete reconstruction across all timesteps. Our method decomposes the
scene into a set of rigid 3D primitives, which are assumed to be moving through the scene. Using
estimated dense 2D correspondences, we jointly infer the rigid motion of these primitives through an
optimisation pipeline, yielding a 4D reconstruction of the scene, i.e. providing 3D geometry
dynamically moving through time. To achieve this, we also introduce a mechanism to extrapolate
motion for objects that become invisible, employing motion-grouping techniques to maintain
continuity. The resulting system enables 4D spatio-temporal awareness, offering capabilities such as
replayable 3D reconstructions of articulated objects through time, multi-object scanning, and object
permanence. On object scanning and multi-object datasets, our system significantly outperforms
existing methods both quantitatively and qualitatively.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/3993 - 4D Primitive-Mache - Glueing Primitives for Persistent 4D Scene Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mazur, Kirill, Taher, Marwan, Davison, Andrew J.

