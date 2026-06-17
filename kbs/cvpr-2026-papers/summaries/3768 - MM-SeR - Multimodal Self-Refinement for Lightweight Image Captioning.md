---
doc_type: short
full_text: sources/3768 - MM-SeR - Multimodal Self-Refinement for Lightweight Image Captioning.md
---

# 3768. MM-SeR: Multimodal Self-Refinement for Lightweight Image Captioning

**Source type:** CVPR 2026 accepted paper
**Paper title:** MM-SeR: Multimodal Self-Refinement for Lightweight Image Captioning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_MM-SeR_Multimodal_Self-Refinement_for_Lightweight_Image_Captioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_MM-SeR_Multimodal_Self-Refinement_for_Lightweight_Image_Captioning_CVPR_2026_paper.pdf

## Abstract-backed summary

Systems such as video chatbots and navigation robots often depend on streaming image captioning to
interpret visual inputs. Existing approaches typically employ large multimodal language models
(MLLMs) for this purpose, but their substantial computational cost hinders practical
application.This limitation motivates our development of a lightweight captioning model. Our
investigation begins by replacing the large-scale language component in MLLMs with a compact
125M-parameter model.Surprisingly, this compact model, despite a 93x reduction in size, achieves
comparable performance to MLLMs, suggesting that factual image captioning does not significantly
require the complex reasoning abilities of LLMs. Despite this promising result, our lightweight
model still lacks reliability. To address this, we draw inspiration from the human visual process:
perceiving a global and coarse understanding of the scene before attending to finer details.
Accordingly, we propose a multimodal self-refinement framework that guides the model to utilize
features from salient regions, identified by referencing the previous coarse caption, and to produce
a refined description. Experimental results demonstrate the superiority of our model in both
single-sentence and detailed captioning, extending even to long-range video QA tasks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3768 - MM-SeR - Multimodal Self-Refinement for Lightweight Image Captioning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Junha, Jo, Yongsik, Min, So Yeon, Xie, Quanting, Kim, Taehwan, Bisk, Yonatan, Choo, Jaegul

