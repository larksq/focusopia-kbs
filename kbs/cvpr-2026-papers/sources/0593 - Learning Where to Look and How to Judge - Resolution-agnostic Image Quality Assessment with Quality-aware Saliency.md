---
doc_type: source
venue: CVPR 2026
paper_index: 593
---

# 0593. Learning Where to Look and How to Judge: Resolution-agnostic Image Quality Assessment with Quality-aware Saliency

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gedik_Learning_Where_to_Look_and_How_to_Judge_Resolution-agnostic_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gedik_Learning_Where_to_Look_and_How_to_Judge_Resolution-agnostic_Image_CVPR_2026_paper.pdf
- Authors: Gedik, Hakan Emre, Gupta, Shashank, Bovik, Alan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0593 - Learning Where to Look and How to Judge - Resolution-agnostic Image Quality Assessment with Quality-aware Saliency]]

## Concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]

## Abstract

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

