---
doc_type: short
full_text: sources/3863 - PEARL - Geometry Aligns Semantics for Training-Free Open-Vocabulary Semantic Segmentation.md
---

# 3863. PEARL: Geometry Aligns Semantics for Training-Free Open-Vocabulary Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PEARL: Geometry Aligns Semantics for Training-Free Open-Vocabulary Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pei_PEARL_Geometry_Aligns_Semantics_for_Training-Free_Open-Vocabulary_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pei_PEARL_Geometry_Aligns_Semantics_for_Training-Free_Open-Vocabulary_Semantic_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Training-free open-vocabulary semantic segmentation (OVSS) promises rapid adaptation to new label
sets without retraining. Yet, many methods rely on heavy post-processing or handle text and vision
in isolation, leaving cross-modal geometry underutilized. Others introduce auxiliary vision
backbones or multi-model pipelines, which increase complexity and latency while compromising design
simplicity.We present PEARL, \underline P rocrust\underline e s \underline a lignment with
text-awa\underline r e \underline L aplacian propagation, a compact two-step inference that follows
an align-then-propagate principle. The Procrustes alignment step performs an orthogonal projection
inside the last self-attention block, rotating keys toward the query subspace via a stable polar
iteration. The text-aware Laplacian propagation then refines per-pixel logits on a small grid
through a confidence-weighted, text-guided graph solve: text provides both a data-trust signal and
neighbor gating, while image gradients preserve boundaries. In this work, our method is fully
training-free, plug-and-play, and uses only fixed constants, adding minimal latency with a small
per-head projection and a few conjugate-gradient steps. Our approach, PEARL, sets a new
state-of-the-art in training-free OVSS without extra data or auxiliary backbones across standard
benchmarks, achieving superior performance under both with-background and without-background
protocols.

## Key concepts

- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/3863 - PEARL - Geometry Aligns Semantics for Training-Free Open-Vocabulary Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pei, Gensheng, Jiang, Xiruo, Cai, Xinhao, Chen, Tao, Yao, Yazhou, Jeon, Byeungwoo

