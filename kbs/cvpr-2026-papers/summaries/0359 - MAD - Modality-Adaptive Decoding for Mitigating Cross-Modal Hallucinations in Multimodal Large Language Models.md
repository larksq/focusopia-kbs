---
doc_type: short
full_text: sources/0359 - MAD - Modality-Adaptive Decoding for Mitigating Cross-Modal Hallucinations in Multimodal Large Language Models.md
---

# 0359. MAD: Modality-Adaptive Decoding for Mitigating Cross-Modal Hallucinations in Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MAD: Modality-Adaptive Decoding for Mitigating Cross-Modal Hallucinations in Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chung_MAD_Modality-Adaptive_Decoding_for_Mitigating_Cross-Modal_Hallucinations_in_Multimodal_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chung_MAD_Modality-Adaptive_Decoding_for_Mitigating_Cross-Modal_Hallucinations_in_Multimodal_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) suffer from cross-modal hallucinations, where one modality
inappropriately influences generation about another, leading to fabricated output. This exposes a
more fundamental deficiency in modality-interaction control. To address this, we propose
Modality-Adaptive Decoding (MAD), a training-free method that adaptively weights modality-specific
decoding branches based on task requirements. MAD leverages the model's inherent ability to
self-assess modality relevance by querying which modalities are needed for each task. The extracted
modality probabilities are then used to adaptively weight contrastive decoding branches, enabling
the model to focus on relevant information while suppressing cross-modal interference. Extensive
experiments on CMM and AVHBench demonstrate that MAD significantly reduces cross-modal
hallucinations across multiple audio-visual language models (7.8% and 2.0% improvements for
VideoLLaMA2-AV, 8.7% and 4.7% improvements for Qwen2.5-Omni). Our approach demonstrates that
explicit modality awareness through self-assessment is crucial for robust multimodal reasoning,
offering a principled extension to existing contrastive decoding methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0359 - MAD - Modality-Adaptive Decoding for Mitigating Cross-Modal Hallucinations in Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chung, Sangyun, Kim, Se Yeon, Chee, Youngchae, Ro, Yong Man

