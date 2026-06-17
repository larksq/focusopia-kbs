---
doc_type: source
venue: CVPR 2026
paper_index: 1866
---

# 1866. Real-Time Dynamic Scene Rendering with Controlled Compressibility and Contact Awareness

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Real-Time_Dynamic_Scene_Rendering_with_Controlled_Compressibility_and_Contact_Awareness_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Real-Time_Dynamic_Scene_Rendering_with_Controlled_Compressibility_and_Contact_Awareness_CVPR_2026_paper.pdf
- Authors: Shi, Boya, Guan, Naiyang, Yi, Xiaodong
- Local PDF: not downloaded

## Linked summary

- [[summaries/1866 - Real-Time Dynamic Scene Rendering with Controlled Compressibility and Contact Awareness]]

## Concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Abstract

Existing dynamic scene rendering methods often adopt rigid-body or direction-limited assumptions,
yet real-world motion and contact routinely violate these, producing artifacts near occlusion
boundaries. To address this, we introduce a unified, source-aware framework for dynamic rendering
that enforces the consistency of Gaussian primitives under explicit manifold constraints. We project
predicted velocities onto physically grounded priors via efficient, parallel inner solves: (i) a
Helmholtz parameterization that separates divergence-free and potential-flow motion components; (ii)
an anisotropic, compressible directional prior; and (iii) an affine family that disentangles
rotation from isotropic scaling. Experiments on extensive benchmarks show consistent improvements
over state-of-the-art methods in reconstruction fidelity and temporal coherence. Our approach
ensures physically realistic rendering, especially near contacts, and substantially reduces
motion-boundary artifacts.

