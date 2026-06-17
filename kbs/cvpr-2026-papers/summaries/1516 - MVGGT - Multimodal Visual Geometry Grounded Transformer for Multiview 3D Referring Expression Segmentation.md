---
doc_type: short
full_text: sources/1516 - MVGGT - Multimodal Visual Geometry Grounded Transformer for Multiview 3D Referring Expression Segmentation.md
---

# 1516. MVGGT: Multimodal Visual Geometry Grounded Transformer for Multiview 3D Referring Expression Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MVGGT: Multimodal Visual Geometry Grounded Transformer for Multiview 3D Referring Expression Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_MVGGT_Multimodal_Visual_Geometry_Grounded_Transformer_for_Multiview_3D_Referring_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_MVGGT_Multimodal_Visual_Geometry_Grounded_Transformer_for_Multiview_3D_Referring_CVPR_2026_paper.pdf

## Abstract-backed summary

Most existing 3D referring expression segmentation (3DRES) methods rely on dense, high-quality point
clouds, while real-world agents such as robots and mobile phones operate with only a few sparse RGB
views and strict latency constraints. We introduce Multi-view 3D Referring Expression Segmentation
(MV-3DRES), where the model must recover scene structure and segment the referred object directly
from sparse multi-view images. Traditional two-stage pipelines, which first reconstruct a point
cloud and then perform segmentation, often yield low-quality geometry, produce coarse or degraded
target regions, and run slowly. We propose the Multimodal Visual Geometry Grounded Transformer
(MVGGT), an efficient end-to-end framework that integrates language information into sparse-view
geometric reasoning through a dual-branch design. Training in this setting exposes a critical
optimization barrier, termed Foreground Gradient Dilution (FGD), where sparse 3D signals lead to
weak supervision. To resolve this, we introduce Per-view No-target Suppression Optimization (PVSO),
which provides stronger and more balanced gradients across views, enabling stable and efficient
learning. To support consistent evaluation, we build MVRefer, a benchmark that defines standardized
settings and metrics for MV-3DRES. Experiments show that MVGGT establishes the first strong baseline
and achieves both high accuracy and fast inference, outperforming existing alternatives. The code is
available at https://mvggt.github.io/.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1516 - MVGGT - Multimodal Visual Geometry Grounded Transformer for Multiview 3D Referring Expression Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Changli, Wang, Haodong, Ji, Jiayi, Yao, Yutian, Du, Chunsai, Kang, Jihua, Fu, Yanwei, Cao, Liujuan

