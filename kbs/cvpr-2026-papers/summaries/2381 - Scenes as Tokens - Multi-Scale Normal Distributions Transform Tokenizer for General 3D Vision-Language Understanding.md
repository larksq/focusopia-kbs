---
doc_type: short
full_text: sources/2381 - Scenes as Tokens - Multi-Scale Normal Distributions Transform Tokenizer for General 3D Vision-Language Understanding.md
---

# 2381. Scenes as Tokens: Multi-Scale Normal Distributions Transform Tokenizer for General 3D Vision-Language Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scenes as Tokens: Multi-Scale Normal Distributions Transform Tokenizer for General 3D Vision-Language Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Scenes_as_Tokens_Multi-Scale_Normal_Distributions_Transform_Tokenizer_for_General_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Scenes_as_Tokens_Multi-Scale_Normal_Distributions_Transform_Tokenizer_for_General_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in 3D vision-language models (VLMs) highlight a strong potential for 3D scene
understanding and reasoning.However, effectively tokenizing 3D scenes into holistic scene tokens,
and leveraging these tokens across diverse 3D understanding tasks, remain highly challenging. We
present NDTokenizer3D, a generalist 3D VLM that performs a wide range of 3D scene understanding
tasks while naturally supporting human interactions, thereby bridging language-level reasoning with
3D spatial understanding. The core of our approach is a novel three-stage scene tokenization
pipeline built upon a Multi-Scale Normal Distributions Transform (NDT) representation, paired with a
Multi-Scale NDT Decoder (MSDec).Specifically, NDTokenizer3D first constructs a multi-scale NDT
representation from raw high-resolution point clouds, preserving both global context and
fine-grained geometric details. Next, the MSDec progressively fuses cross-scale NDT features,
producing holistic scene tokens consumable by LLM endpoints. Beyond tokenization, MSDec is
repurposed as a general interface for human-interactive prompting (points, boxes, masks) and
segmentation-mask decoding, unifying diverse 3D scene understanding tasks within a single
architecture. With this compact and unified design, NDTokenizer3D offers a fine-grained,
general-purpose 3D VLM, achieving remarkable improvements in 3D Referring Segmentation, 3D Visual
Question Answering, and 3D Dense Captioning.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/2381 - Scenes as Tokens - Multi-Scale Normal Distributions Transform Tokenizer for General 3D Vision-Language Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Yutao, Zhao, Cheng, Mittal, Gaurav, Kukkala, Rohith, Chellappa, Rama, Peng, Cheng, Chen, Mei

