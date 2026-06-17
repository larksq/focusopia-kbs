---
doc_type: source
venue: CVPR 2026
paper_index: 1153
---

# 1153. Reevaluating the Intra-Modal Misalignment Hypothesis in CLIP

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Herzog_Reevaluating_the_Intra-Modal_Misalignment_Hypothesis_in_CLIP_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Herzog_Reevaluating_the_Intra-Modal_Misalignment_Hypothesis_in_CLIP_CVPR_2026_paper.pdf
- Authors: Herzog, Jonas, Wang, Yue
- Local PDF: not downloaded

## Linked summary

- [[summaries/1153 - Reevaluating the Intra-Modal Misalignment Hypothesis in CLIP]]

## Concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent research suggested that the embeddings produced by CLIP-like contrastive language-image
training are suboptimal for image-only tasks. The main theory is that the inter-modal
(language-image) alignment loss ignores intra-modal (image-image) alignment, leading to poorly
calibrated distances between images. In this study, we question this intra-modal misalignment
hypothesis. We reexamine its foundational theoretical argument, the indicators used to support it,
and the performance metrics affected. For the theoretical argument, we demonstrate that there are no
such supposed degrees of freedom for image embedding distances. For the empirical measures, our
findings reveal they yield similar results for language-image trained models (CLIP, SigLIP) and
image-image trained models (DINO, SigLIP2). This indicates the observed phenomena do not stem from a
misalignment specific to the former. Experiments on the commonly studied intra-modal tasks retrieval
and few-shot classification confirm that addressing supposed misalignment is unnecessary for best
performance.

