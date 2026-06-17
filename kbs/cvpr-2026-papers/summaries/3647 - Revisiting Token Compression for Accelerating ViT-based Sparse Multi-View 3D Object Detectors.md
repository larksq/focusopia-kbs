---
doc_type: short
full_text: sources/3647 - Revisiting Token Compression for Accelerating ViT-based Sparse Multi-View 3D Object Detectors.md
---

# 3647. Revisiting Token Compression for Accelerating ViT-based Sparse Multi-View 3D Object Detectors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting Token Compression for Accelerating ViT-based Sparse Multi-View 3D Object Detectors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_Revisiting_Token_Compression_for_Accelerating_ViT-based_Sparse_Multi-View_3D_Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_Revisiting_Token_Compression_for_Accelerating_ViT-based_Sparse_Multi-View_3D_Object_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Transformer (ViT)-based sparse multi-view 3D object detectors have achieved remarkable
accuracy but still suffer from high inference latency due to heavy token processing. To accelerate
these models, token compression has been widely explored. However, our revisit of existing
strategies, such as token pruning, merging, and patch size enlargement, reveals that they often
discard informative background cues, disrupt contextual consistency, and lose fine-grained
semantics, negatively affecting 3D detection. To overcome these limitations, we propose SEPatch3D, a
novel framework that dynamically adjusts patch sizes while preserving critical semantic information
within coarse patches. Specifically, we design Spatiotemporal-aware Patch Size Selection (SPSS) that
assigns small patches to scenes containing nearby objects to preserve fine details and large patches
to background-dominated scenes to reduce computation cost. To further mitigate potential detail
loss, Informative Patch Selection (IPS) selects the informative patches for feature refinement, and
Cross-Granularity Feature Enhancement (CGFE) injects fine-grained details into selected coarse
patches, enriching semantic features. Experiments on the nuScenes and Argoverse 2 validation sets
show that SEPatch3D achieves up to 57% faster inference than the StreamPETR baseline and 20% higher
efficiency than the state-of-the-art ToC3D-faster, while preserving comparable detection accuracy.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/3647 - Revisiting Token Compression for Accelerating ViT-based Sparse Multi-View 3D Object Detectors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ji, Mingqian, Zhang, Shanshan, Yang, Jian

