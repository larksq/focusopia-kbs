---
doc_type: short
full_text: sources/2911 - Opti-NeuS - Neural Reconstruction for Dual-Layered Transparent and Opaque Objects.md
---

# 2911. Opti-NeuS: Neural Reconstruction for Dual-Layered Transparent and Opaque Objects

**Source type:** CVPR 2026 accepted paper
**Paper title:** Opti-NeuS: Neural Reconstruction for Dual-Layered Transparent and Opaque Objects
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Opti-NeuS_Neural_Reconstruction_for_Dual-Layered_Transparent_and_Opaque_Objects_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Opti-NeuS_Neural_Reconstruction_for_Dual-Layered_Transparent_and_Opaque_Objects_CVPR_2026_paper.pdf

## Abstract-backed summary

3D reconstruction of transparent objects from multiple views has been a long-standing challenge. In
contrast to opaque objects, transparent objects exhibit complex refraction that causes serious image
distortions, resulting in a highly ill-posed problem. Existing reconstruction methods commonly
depend on special capture devices or controlled environments, which provide more priors and simplify
the modeling of refraction. More importantly, these methods lack the capability for reconstruction
of mixed transparent and opaque objects, being confined to transparent or opaque materials. To
address these challenges, we propose Opti-NeuS, a novel method for reconstructing transparent and
opaque objects without controlled environments or additional input. Opti-NeuS incorporates a novel
Network to obtain spatially-varying IoR for tracing the refractive ray paths, which can finally
model refractive visual distortions. To deal with dual-layered transparent and opaque objects, we
devise a two-stage hierarchical reconstruction strategy that decouples outer and inner geometry,
combined with alpha-blending for transparency-aware surface separation. Experiments show that
Opti-NeuS achieves practical effectiveness and outperforms prior works.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2911 - Opti-NeuS - Neural Reconstruction for Dual-Layered Transparent and Opaque Objects]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yi, Zhang, Gaoyang, Tan, Jun, Liu, Xinguo

