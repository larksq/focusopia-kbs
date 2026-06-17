---
doc_type: short
full_text: sources/0936 - LumiMotion - Improving Gaussian Relighting with Scene Dynamics.md
---

# 0936. LumiMotion: Improving Gaussian Relighting with Scene Dynamics

**Source type:** CVPR 2026 accepted paper
**Paper title:** LumiMotion: Improving Gaussian Relighting with Scene Dynamics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kaleta_LumiMotion_Improving_Gaussian_Relighting_with_Scene_Dynamics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kaleta_LumiMotion_Improving_Gaussian_Relighting_with_Scene_Dynamics_CVPR_2026_paper.pdf

## Abstract-backed summary

In 3D reconstruction, the problem of inverse rendering, namely recovering the illumination of the
scene and the material properties, is fundamental. Existing Gaussian Splatting-based methods
primarily target static scenes and often assume simplified or moderate lighting to avoid entan-
gling shadows with surface appearance. This limits their ability to accurately separate lighting
effects from mate- rial properties, particularly in real-world conditions. We address this
limitation by leveraging dynamic elements-- regions of the scene that undergo motion--as a
supervisory signal for inverse rendering. Motion reveals the same sur- faces under varying lighting
conditions, providing stronger cues for disentangling material and illumination. This the- sis is
supported by our experimental results which show we improve LPIPS by 23% for albedo estimation and
by 15% for scene relighting relative to next-best baseline. To this end, we introduce LumiMotion,
the first Gaussian-based approach that leverages dynamics for inverse rendering and operates in
arbitrary dynamic scenes. Our method learns a dynamic 2D Gaussian Splatting representation that em-
ploys a set of novel constraints which encourage the dy- namic regions of the scene to deform, while
keeping static regions stable. As we demonstrate, this separation is crucial for correct
optimization of the albedo. Finally, we release a new synthetic benchmark comprising five scenes
under four lighting conditions, each in both static and dynamic variants, for the first time
enabling systematic evaluation of inverse rendering methods in dynamic environments and challenging
lighting.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0936 - LumiMotion - Improving Gaussian Relighting with Scene Dynamics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kaleta, Joanna, Wójcik, Piotr, Marzol, Kacper, Trzcinski, Tomasz, Kania, Kacper, Kowalski, Marek

