---
doc_type: short
full_text: sources/1153 - Reevaluating the Intra-Modal Misalignment Hypothesis in CLIP.md
---

# 1153. Reevaluating the Intra-Modal Misalignment Hypothesis in CLIP

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reevaluating the Intra-Modal Misalignment Hypothesis in CLIP
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Herzog_Reevaluating_the_Intra-Modal_Misalignment_Hypothesis_in_CLIP_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Herzog_Reevaluating_the_Intra-Modal_Misalignment_Hypothesis_in_CLIP_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1153 - Reevaluating the Intra-Modal Misalignment Hypothesis in CLIP]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Herzog, Jonas, Wang, Yue

