---
doc_type: short
full_text: sources/0922 - Geometry-Guided 3D Visual Token Pruning for Video-Language Models.md
---

# 0922. Geometry-Guided 3D Visual Token Pruning for Video-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Geometry-Guided 3D Visual Token Pruning for Video-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Geometry-Guided_3D_Visual_Token_Pruning_for_Video-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Geometry-Guided_3D_Visual_Token_Pruning_for_Video-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models have demonstrated remarkable capabilities in 2D vision, motivating
their extension to 3D scene understanding. Recent studies represent 3D scenes as 3D spatial videos
composed of image sequences with depth and camera pose information, enabling pre-trained
video-language models to perform 3D reasoning tasks. However, the large number of visual tokens in
spatial videos remains a major bottleneck for efficient inference. Existing pruning methods overlook
the view consistency of spatial videos and the spatial diversity of the remaining tokens, which
prevents them from effectively removing inter-frame redundancy and preserving scene completeness. In
this paper, we propose Geo3DPruner, a Geometry-Guided 3D Visual Token Pruning framework. Geo3DPruner
first models cross-frame relevance through geometry-aware global attention, and then performs a
two-stage pruning process. The intra-voxel stage selects representative multi-view features within
each voxel, while the inter-voxel stage preserves spatial diversity by selecting a globally
distributed subset of voxels. Extensive experiments on multiple 3D scene understanding benchmarks
demonstrate that Geo3DPruner retains over 90% of the original performance while pruning 90% of
visual tokens, significantly outperforming existing text-guided and vision-guided pruning methods.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0922 - Geometry-Guided 3D Visual Token Pruning for Video-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Han, Huang, Zehao, Fu, Jiahui, Wang, Naiyan, Liu, Si

