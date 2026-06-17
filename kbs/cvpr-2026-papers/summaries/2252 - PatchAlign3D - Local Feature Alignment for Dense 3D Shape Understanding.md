---
doc_type: short
full_text: sources/2252 - PatchAlign3D - Local Feature Alignment for Dense 3D Shape Understanding.md
---

# 2252. PatchAlign3D: Local Feature Alignment for Dense 3D Shape Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** PatchAlign3D: Local Feature Alignment for Dense 3D Shape Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hadgi_PatchAlign3D_Local_Feature_Alignment_for_Dense_3D_Shape_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hadgi_PatchAlign3D_Local_Feature_Alignment_for_Dense_3D_Shape_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Current foundation models for 3D shapes excel at global tasks (retrieval, classification) but
transfer poorly to local part-level reasoning. Recent approaches leverage vision and language
foundation models to directly solve dense tasks through multi-view renderings and text queries.
While promising, these pipelines require expensive inference over multiple renderings, depend
heavily on large language-model (LLM) prompt engineering for captions, and fail to exploit the
inherent 3D geometry of shapes. We address this gap by introducing an encoder-only 3D model that
produces language-aligned patch-level features directly from point clouds. Our pre-training approach
builds on existing data engines that generate part-annotated 3D shapes by pairing multi-view SAM
regions with VLM captioning. Using this data, we train a point cloud transformer encoder in two
stages: (1) distillation of dense 2D features from visual encoders such as DINOv2 into 3D patches,
and (2) alignment of these patch embeddings with part-level text embeddings through a multi-positive
contrastive objective. Our 3D encoder achieves zero-shot 3D part segmentation with fast single-pass
inference without any test-time multi-view rendering, while significantly outperforming previous
rendering-based and feed-forward approaches across several 3D part segmentation benchmarks.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Source note

- [[sources/2252 - PatchAlign3D - Local Feature Alignment for Dense 3D Shape Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hadgi, Souhail, Gong, Bingchen, Sundararaman, Ramana, Pierson, Emery, Li, Lei, Wonka, Peter, Ovsjanikov, Maks

