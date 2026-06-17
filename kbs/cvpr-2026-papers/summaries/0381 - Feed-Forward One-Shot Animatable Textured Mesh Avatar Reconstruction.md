---
doc_type: short
full_text: sources/0381 - Feed-Forward One-Shot Animatable Textured Mesh Avatar Reconstruction.md
---

# 0381. Feed-Forward One-Shot Animatable Textured Mesh Avatar Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Feed-Forward One-Shot Animatable Textured Mesh Avatar Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Feed-Forward_One-Shot_Animatable_Textured_Mesh_Avatar_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Feed-Forward_One-Shot_Animatable_Textured_Mesh_Avatar_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce MeshLAM, a feed-forward framework for one-shot animatable mesh head reconstruction that
generates high-fidelity, animatable 3D head avatars from a single image. Unlike previous work that
relies on time-consuming test-time optimization or extensive multi-view data, our method produces
complete mesh representations with inherent animatability from a single image in a single forward
pass. Our approach employs a dual shape and texture map architecture that simultaneously processes
mesh vertices and texture map with extracted image features from a shared transformer backbone,
allowing for coherent shape carving and appearance modeling. To prevent mesh collapse and ensure
topological integrity during feed-forward deformation, we propose an iterative GRU-based decoding
mechanism with progressive geometry deformation and texture refinement, coupled with a novel
reprojection-based texture guidance mechanism that anchors appearance learning to the input image.
Extensive experiments demonstrate that our method outperforms state-of-the-art approaches in
reconstruction quality, animation capability, and computational efficiency. Project page at
https://meshlam.github.io.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/human-avatar-reconstruction|Human Avatar Reconstruction]]

## Source note

- [[sources/0381 - Feed-Forward One-Shot Animatable Textured Mesh Avatar Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Yisheng

