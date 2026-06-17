---
doc_type: short
full_text: sources/3069 - Neu-PiG - Neural Preconditioned Grids for Fast Dynamic Surface Reconstruction on Long Sequences.md
---

# 3069. Neu-PiG: Neural Preconditioned Grids for Fast Dynamic Surface Reconstruction on Long Sequences

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neu-PiG: Neural Preconditioned Grids for Fast Dynamic Surface Reconstruction on Long Sequences
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kaltheuner_Neu-PiG_Neural_Preconditioned_Grids_for_Fast_Dynamic_Surface_Reconstruction_on_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kaltheuner_Neu-PiG_Neural_Preconditioned_Grids_for_Fast_Dynamic_Surface_Reconstruction_on_CVPR_2026_paper.pdf

## Abstract-backed summary

Temporally consistent surface reconstruction of dynamic 3D objects from unstructured point cloud
data remains challenging, especially for very long sequences. Existing methods either optimize
deformations incrementally, risking drift and requiring long runtimes, or rely on complex learned
models that demand category-specific training. We present Neu-PiG, a fast deformation optimization
method based on a novel preconditioned latent-grid encoding that distributes spatial features
parameterized on the position and normal direction of a keyframe surface. Our method encodes entire
deformations across all time steps at various spatial scales into a multi-resolution latent grid,
parameterized by the position and normal direction of a reference surface from a single keyframe.
This latent representation is then augmented for time modulation and decoded into per-frame 6-DoF
deformations via a lightweight multi-layer perceptron (MLP). To achieve high-fidelity, drift-free
surface reconstructions in seconds, we employ Sobolev preconditioning during gradient-based training
of the latent space, completely avoiding the need for any explicit correspondences or further
priors. Experiments across diverse human and animal datasets demonstrate that Neu-PiG outperforms
state-the-art approaches, offering both superior accuracy and scalability to long sequences while
running at least 60x faster than existing training-free methods and achieving inference speeds on
the same order as heavy pre-trained models.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3069 - Neu-PiG - Neural Preconditioned Grids for Fast Dynamic Surface Reconstruction on Long Sequences]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kaltheuner, Julian, Dröge, Hannah, Plack, Markus, Stotko, Patrick, Klein, Reinhard

