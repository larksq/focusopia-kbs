---
doc_type: short
full_text: sources/0593 - Learning Where to Look and How to Judge - Resolution-agnostic Image Quality Assessment with Quality-aware Saliency.md
---

# 0593. Learning Where to Look and How to Judge: Resolution-agnostic Image Quality Assessment with Quality-aware Saliency

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Where to Look and How to Judge: Resolution-agnostic Image Quality Assessment with Quality-aware Saliency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gedik_Learning_Where_to_Look_and_How_to_Judge_Resolution-agnostic_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gedik_Learning_Where_to_Look_and_How_to_Judge_Resolution-agnostic_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

No-reference image quality assessment (NR IQA) has recently benefited from deep and multimodal
models, yet many SOTA systems still violate at least one basic requirement: they either discard
critical quality cues via aggressive resizing, fail to generalize across resolutions, cannot be
jointly trained on heterogeneous IQA datasets with mismatched MOS scales, or require prohibitive
computation. We present ReLIQS, a model for Resolution-agnostic Learning for Image Quality with
Saliency, which is resolution-agnostic, preserves original-resolution quality cues, learns from
multiple subjective studies, and remains computationally efficient and budget-adaptive. ReLIQS is a
CLIP-based multiscale patch-driven architecture that learns both where to look and how to judge
quality. Fixed-size patches are sampled across multiple resolutions, including the original
resolution, and encoded with a CLIP vision backbone. A lightweight Perceptual Importance Estimator
then predicts IQA-specific importance maps to select a small set of informative patches, and a
Quality Aspect Module aggregates their embeddings into a single image-level score. Across authentic,
synthetic, and AIGC benchmarks spanning diverse resolutions and distortions, ReLIQS generalizes
better than strong CNN-, CLIP-, and MLLM-based baselines with matching or reduced computational
cost.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]

## Source note

- [[sources/0593 - Learning Where to Look and How to Judge - Resolution-agnostic Image Quality Assessment with Quality-aware Saliency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gedik, Hakan Emre, Gupta, Shashank, Bovik, Alan

