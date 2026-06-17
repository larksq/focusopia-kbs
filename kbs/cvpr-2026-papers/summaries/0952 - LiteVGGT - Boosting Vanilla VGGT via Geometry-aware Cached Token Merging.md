---
doc_type: short
full_text: sources/0952 - LiteVGGT - Boosting Vanilla VGGT via Geometry-aware Cached Token Merging.md
---

# 0952. LiteVGGT: Boosting Vanilla VGGT via Geometry-aware Cached Token Merging

**Source type:** CVPR 2026 accepted paper
**Paper title:** LiteVGGT: Boosting Vanilla VGGT via Geometry-aware Cached Token Merging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shu_LiteVGGT_Boosting_Vanilla_VGGT_via_Geometry-aware_Cached_Token_Merging_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shu_LiteVGGT_Boosting_Vanilla_VGGT_via_Geometry-aware_Cached_Token_Merging_CVPR_2026_paper.pdf

## Abstract-backed summary

3D vision foundation models like Visual Geometry Grounded Transformer (VGGT) have advanced greatly
in geometric perception. However it is time-consuming and memory-intensive for long sequences,
limiting application to large-scale scenes beyond hundreds of images. To address this, we propose
LiteVGGT, achieving up to 10x speedup and substantial memory reduction, enabling efficient
processing of 1000-image scenes. We derive two key insights for 3D reconstruction: 1) tokens from
local image regions have inherent geometric correlations, leading to high similarity and
computational redundancy; 2) token similarity across adjacent network layers remains stable,
allowing for reusable merge decisions. Guided by these, we design a simple yet efficient strategy,
dubbed geometry-aware cached token merging . We analyze each token's geometric importance,
optimizing anchor token selection to better preserve key information for reconstruction. We also
cache and reuse merge indices across layers, substantially reducing latency with minimal accuracy
impact. This strategy retains VGGT's core performance, enabling efficient fine-tuning and FP8
quantization for further gains. Extensive experiments validate LiteVGGT's effectiveness,
scalability, and robustness.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/0952 - LiteVGGT - Boosting Vanilla VGGT via Geometry-aware Cached Token Merging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shu, Zhijian, Lin, Cheng, Xie, Tao, Yin, Wei, Li, Ben, Pu, Zhiyuan, Li, Weize, Yao, Yao, Cao, Xun, Guo, Xiaoyang, Long, Xiao-Xiao

