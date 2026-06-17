---
doc_type: short
full_text: sources/0148 - UniVerse - Empower Unified Generation with Reasoning and Knowledge.md
---

# 0148. UniVerse: Empower Unified Generation with Reasoning and Knowledge

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniVerse: Empower Unified Generation with Reasoning and Knowledge
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_UniVerse_Empower_Unified_Generation_with_Reasoning_and_Knowledge_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_UniVerse_Empower_Unified_Generation_with_Reasoning_and_Knowledge_CVPR_2026_paper.pdf

## Abstract-backed summary

Current text-to-image (T2I) generation models often struggle with prompts that require complex
reasoning or specialized knowledge, failing to accurately interpret implicit user intent. To bridge
this gap, we introduce T2I-Reason, a large-scale dataset designed to empower text-to-image
generation in unified multimodal models (UMMs) with reasoning and knowledge. The dataset contains
120k pairs of text triplet and image. The text triplet consists of (1) an implicit prompt, which
requires reasoning or knowledge to decipher its underlying meaning; (2) a reasoning chain, which
provides a step-by-step analysis to resolve the implicit prompt's meaning; and (3) an explicit
prompt, a clear and straightforward visual description prepared for T2I generation. T2I-Reason is
meticulously constructed: 65k samples are dedicated to reasoning, specifically targeting arithmetic
reasoning, spatial-attribute relationship reasoning, deductive reasoning (cause to effect), and
abductive reasoning (effect to cause). While 55k samples necessitate specialized knowledge, which
covers multiple disciplines, spatial-temporal concepts, and entity knowledge. To validate the
effectiveness of our dataset, we train a unified multimodal model, Bagel, on our dataset. Results
across multiple benchmarks that evaluate the reasoning capabilities of T2I generation demonstrate
that our model achieves significant and consistent improvements on both composition and reasoning,
confirming that explicit training on intermediate reasoning chains is a pivotal step towards more
intelligent unified generative models.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0148 - UniVerse - Empower Unified Generation with Reasoning and Knowledge]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Kaiyue, Jin, Weiyang, Duan, Chengqi, Fang, Rongyao, Liu, Xian, Niu, Yuwei, Wang, Chunwei, Li, Aoxue, Liu, Xihui

