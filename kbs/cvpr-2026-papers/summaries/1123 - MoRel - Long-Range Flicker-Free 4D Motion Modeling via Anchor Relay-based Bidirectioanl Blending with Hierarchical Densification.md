---
doc_type: short
full_text: sources/1123 - MoRel - Long-Range Flicker-Free 4D Motion Modeling via Anchor Relay-based Bidirectioanl Blending with Hierarchical Densification.md
---

# 1123. MoRel: Long-Range Flicker-Free 4D Motion Modeling via Anchor Relay-based Bidirectioanl Blending with Hierarchical Densification

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoRel: Long-Range Flicker-Free 4D Motion Modeling via Anchor Relay-based Bidirectioanl Blending with Hierarchical Densification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kwak_MoRel_Long-Range_Flicker-Free_4D_Motion_Modeling_via_Anchor_Relay-based_Bidirectioanl_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kwak_MoRel_Long-Range_Flicker-Free_4D_Motion_Modeling_via_Anchor_Relay-based_Bidirectioanl_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in 4D Gaussian Splatting (4DGS) have extended the high-speed rendering capability of
3D Gaussian Splatting (3DGS) into the temporal domain, enabling real-time rendering of dynamic
scenes.However, one of the major remaining challenges lies in modeling long-range motion-contained
dynamic videos, where a naive extension of existing methods leads to severe memory explosion,
temporal flickering, and failure to handle appearing or disappearing occlusions over time. To
address these challenges, we propose a novel 4DGS framework characterized by an Anchor Relay-based
Bidirectional Blending (ARBB) mechanism, named MoRel, which enables temporally consistent and
memory-efficient modeling of long-range dynamic scenes.Our method progressively constructs locally
canonical anchor spaces at key-frame time index and models inter-frame deformations at the anchor
level, enhancing temporal coherence. By learning bidirectional deformations between KfA and
adaptively blending them through learnable opacity control, our approach mitigates temporal
discontinuities and flickering artifacts.We further introduce a Feature-variance-guided Hierarchical
Densification (FHD) scheme that effectively densifies KfA's while keeping rendering quality, based
on an assigned level of feature-variance.To effectively evaluate our model's capability to handle
real-world long-range 4D motion, we newly compose long-range 4D motion-contained dataset, called
SelfCap_ \text LR . It has larger average dynamic motion magnitude, captured at spatially wider
spaces, compared to previous dynamic video datasets.Overall, our MoRel achieves temporally coherent
and flicker-free long-range 4D reconstruction while maintaining bounded memory usage, demonstrating
both scalability and efficiency in dynamic Gaussian-based representations. The code and project page
will be publicly released.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]

## Source note

- [[sources/1123 - MoRel - Long-Range Flicker-Free 4D Motion Modeling via Anchor Relay-based Bidirectioanl Blending with Hierarchical Densification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kwak, Sangwoon, Kwon, Weeyoung, Jeong, Jun Young, Kim, Geonho, Cheong, Won-Sik, Oh, Jihyong

