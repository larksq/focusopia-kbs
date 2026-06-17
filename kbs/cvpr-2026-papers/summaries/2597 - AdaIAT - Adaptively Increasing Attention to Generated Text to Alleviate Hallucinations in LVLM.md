---
doc_type: short
full_text: sources/2597 - AdaIAT - Adaptively Increasing Attention to Generated Text to Alleviate Hallucinations in LVLM.md
---

# 2597. AdaIAT: Adaptively Increasing Attention to Generated Text to Alleviate Hallucinations in LVLM

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdaIAT: Adaptively Increasing Attention to Generated Text to Alleviate Hallucinations in LVLM
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_AdaIAT_Adaptively_Increasing_Attention_to_Generated_Text_to_Alleviate_Hallucinations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_AdaIAT_Adaptively_Increasing_Attention_to_Generated_Text_to_Alleviate_Hallucinations_CVPR_2026_paper.pdf

## Abstract-backed summary

Hallucination has been a significant impediment to the development and application of current Large
Vision-Language Models (LVLMs). To mitigate hallucinations, one intuitive and effective way is to
directly increase attention weights to image tokens during inference. Although this effectively
reduces the hallucination rate, it often induces repetitive descriptions. To address this, we first
conduct an analysis of attention patterns and reveal that real object tokens tend to assign higher
attention to the generated text than hallucinated ones. This inspires us to leverage the generated
text, which contains instruction-related visual information and contextual knowledge, to alleviate
hallucinations while maintaining linguistic coherence. We therefore propose Increase Attention to
Generated Text (IAT) and demonstrate that it significantly reduces the hallucination rate while
avoiding repetitive descriptions. To prevent naive amplification from impairing the inherent
prediction capabilities of LVLMs, we further explore Adaptive IAT (AdaIAT) that employs a layer-wise
threshold to control intervention time and fine-grained amplification magnitude tailored to the
characteristics of each attention head.Both analysis and experiments demonstrate the effectiveness
of AdaIAT. Results of several LVLMs show that AdaIAT effectively alleviates hallucination (reducing
hallucination rates C_S and C_I on LLaVA-1.5 by 35.8% and 37.1%, respectively) while preserving
linguistic performance and prediction capability, achieving an attractive trade-off.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2597 - AdaIAT - Adaptively Increasing Attention to Generated Text to Alleviate Hallucinations in LVLM]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Li'an, He, Ziqiang, Zheng, Jibin, Li, Jin, Wang, Z. Jane, Kang, Xiangui

