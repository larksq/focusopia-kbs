---
doc_type: short
full_text: sources/1352 - FlashVGGT - Efficient and Scalable Visual Geometry Transformers with Compressed Descriptor Attention.md
---

# 1352. FlashVGGT: Efficient and Scalable Visual Geometry Transformers with Compressed Descriptor Attention

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlashVGGT: Efficient and Scalable Visual Geometry Transformers with Compressed Descriptor Attention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FlashVGGT_Efficient_and_Scalable_Visual_Geometry_Transformers_with_Compressed_Descriptor_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FlashVGGT_Efficient_and_Scalable_Visual_Geometry_Transformers_with_Compressed_Descriptor_CVPR_2026_paper.pdf

## Abstract-backed summary

3D reconstruction from multi-view images is a core challenge in computer vision. Recently,
feed-forward methods have emerged as efficient and robust alternatives to traditional per-scene
optimization techniques. Among them, state-of-the-art models like the Visual Geometry Grounding
Transformer (VGGT) leverage full self-attention over all image tokens to capture global
relationships. However, this approach suffers from poor scalability due to the quadratic complexity
of self-attention and the large number of tokens generated in long image sequences.In this work, we
introduce FlashVGGT, an efficient alternative that addresses this bottleneck through a
descriptor-based attention mechanism. Instead of applying dense global attention across all tokens,
FlashVGGT compresses spatial information from each frame into a compact set of **descriptor
tokens**. Global attention is then computed as cross-attention between the full set of image tokens
and this smaller descriptor set, significantly reducing computational overhead.Moreover, the
compactness of the descriptors enables online inference over long sequences via a chunk-recursive
mechanism that reuses cached descriptors from previous chunks. Experimental results show that
FlashVGGT achieves reconstruction accuracy competitive with VGGT while reducing inference time to
just **9.3%** for 1,000 images, and scaling efficiently to sequences exceeding **3,000** images.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1352 - FlashVGGT - Efficient and Scalable Visual Geometry Transformers with Compressed Descriptor Attention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zipeng, Xu, Dan

