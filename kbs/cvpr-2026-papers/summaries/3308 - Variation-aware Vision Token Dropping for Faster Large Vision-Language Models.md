---
doc_type: short
full_text: sources/3308 - Variation-aware Vision Token Dropping for Faster Large Vision-Language Models.md
---

# 3308. Variation-aware Vision Token Dropping for Faster Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Variation-aware Vision Token Dropping for Faster Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Variation-aware_Vision_Token_Dropping_for_Faster_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Variation-aware_Vision_Token_Dropping_for_Faster_Large_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (LVLMs) have demonstrated remarkable capabilities in multimodal
understanding tasks. However, the increasing demand for high-resolution image and long-video
understanding results in substantial token counts, consequently leading to reduced inference
efficiency. Token compression offers a direct solution by reducing the number of tokens to be
processed, thereby improving computational efficiency without architectural changes. Through
extensive analysis, we identify two critical limitations in existing inner-LLM token compression
methods: positional bias and incompatibility with efficient operators, which critically hinder their
practical deployment for LVLM acceleration. This paper presents the first approach from a dynamic
token variation perspective, revealing that visual token variations within LLMs exhibit
task-agnostic properties. We propose Variation-aware Vision Token Dropping (i.e., V2Drop), which
progressively removes visual tokens with minimal variation during LVLM inference, thereby enhancing
computational efficiency. Extensive experiments across multiple models and benchmarks consistently
demonstrate that V2Drop maintains 94.0% and 98.6% of the original performance for image and video
understanding tasks respectively, while reducing LLM generation latency by 31.5% and 74.2%.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/3308 - Variation-aware Vision Token Dropping for Faster Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Junjie, Liu, Xuyang, Wen, Zichen, Wang, Yiyu, Huang, Siteng, Chen, Honggang

