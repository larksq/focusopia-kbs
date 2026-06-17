---
doc_type: short
full_text: sources/0179 - Retrieve and Segment - Are a Few Examples Enough to Bridge the Supervision Gap in Open-Vocabulary Segmentation?.md
---

# 0179. Retrieve and Segment: Are a Few Examples Enough to Bridge the Supervision Gap in Open-Vocabulary Segmentation?

**Source type:** CVPR 2026 accepted paper
**Paper title:** Retrieve and Segment: Are a Few Examples Enough to Bridge the Supervision Gap in Open-Vocabulary Segmentation?
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Aravanis_Retrieve_and_Segment_Are_a_Few_Examples_Enough_to_Bridge_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Aravanis_Retrieve_and_Segment_Are_a_Few_Examples_Enough_to_Bridge_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary segmentation (OVS) extends the zero-shot recognition capabilities of vision-language
models (VLMs) to pixel-level prediction, enabling segmentation of arbitrary categories specified by
text prompts. Despite recent progress, OVS lags behind fully supervised approaches due to two
challenges: the coarse image-level supervision used to train VLMs and the semantic ambiguity of
natural language. We address these limitations by introducing a few-shot setting that augments
textual prompts with a support set of pixel-annotated images. Building on this, we propose a
retrieval-augmented test-time adapter that learns a lightweight, per-image classifier by fusing
textual and visual support features. Unlike prior methods relying on late, hand-crafted fusion, our
approach performs learned, per-query fusion, achieving stronger synergy between modalities. The
method supports continually expanding support sets, and applies to fine-grained tasks such as
personalized segmentation. Experiments show that we significantly narrow the gap between zero-shot
and supervised segmentation while preserving open-vocabulary ability.

## Key concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0179 - Retrieve and Segment - Are a Few Examples Enough to Bridge the Supervision Gap in Open-Vocabulary Segmentation?]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Aravanis, Tilemachos, Stojnić, Vladan, Psomas, Bill, Komodakis, Nikos, Tolias, Giorgos

