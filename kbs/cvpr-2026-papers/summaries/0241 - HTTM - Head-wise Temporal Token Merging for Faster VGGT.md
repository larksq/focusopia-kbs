---
doc_type: short
full_text: sources/0241 - HTTM - Head-wise Temporal Token Merging for Faster VGGT.md
---

# 0241. HTTM: Head-wise Temporal Token Merging for Faster VGGT

**Source type:** CVPR 2026 accepted paper
**Paper title:** HTTM: Head-wise Temporal Token Merging for Faster VGGT
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_HTTM_Head-wise_Temporal_Token_Merging_for_Faster_VGGT_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_HTTM_Head-wise_Temporal_Token_Merging_for_Faster_VGGT_CVPR_2026_paper.pdf

## Abstract-backed summary

The Visual Geometry Grounded Transformer (VGGT) marks a significant leap forward in 3D scene
reconstruction, as it is the first model that directly infers all key 3D attributes (camera poses,
depths, and dense geometry) jointly in one pass. However, this joint inference mechanism requires
global attention layers that perform all-to-all attention computation on tokens from all views. For
reconstruction of large scenes with long-sequence inputs, this causes a significant latency
bottleneck. In this paper, we propose head-wise temporal merging (HTTM), a training-free 3D token
merging method for accelerating VGGT. Existing merging techniques merge tokens uniformly across
different attention heads, resulting in identical tokens in the layers' output, which hinders the
model's representational ability. HTTM tackles this problem by merging tokens in multi-head
granularity, which preserves the uniqueness of feature tokens after head concatenation.
Additionally, this enables HTTM to leverage the spatial locality and temporal correspondence
observed at the head level to achieve higher merging ratios with lower merging costs compared to
existing methods. Thus, HTTM achieves up to 7x acceleration with negligible performance drops in a
GPU-based inference.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0241 - HTTM - Head-wise Temporal Token Merging for Faster VGGT]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Weitian, Meiner, Lukas, Shubham, Rai, De La Parra, Cecilia, Kumar, Akash

