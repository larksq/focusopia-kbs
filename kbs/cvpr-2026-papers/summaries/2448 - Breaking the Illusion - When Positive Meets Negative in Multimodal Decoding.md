---
doc_type: short
full_text: sources/2448 - Breaking the Illusion - When Positive Meets Negative in Multimodal Decoding.md
---

# 2448. Breaking the Illusion: When Positive Meets Negative in Multimodal Decoding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Breaking the Illusion: When Positive Meets Negative in Multimodal Decoding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Breaking_the_Illusion_When_Positive_Meets_Negative_in_Multimodal_Decoding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Breaking_the_Illusion_When_Positive_Meets_Negative_in_Multimodal_Decoding_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) are frequently undermined by object hallucination--generating content
that contradicts visual reality--due to an over-reliance on linguistic priors. We introduce
Positive-and-Negative Decoding (PND), a training-free inference framework that intervenes directly
in the decoding process to enforce visual fidelity. PND is motivated by our key finding of a
critical attention deficit in VLMs, where visual features are empirically under-weighted. Our
framework corrects this via a dual-path contrast: The positive path amplifies salient visual
evidence using multi-layer attention to encourage faithful descriptions, directly counteracting the
attention deficit. Simultaneously, the negative path identifies and degrades the core object's
features to create a strong counterfactual, which penalizes ungrounded, prior-dominant generation.
By contrasting the model's outputs from these two perspectives at each step, PND steers generation
towards text that is not just linguistically probable, but visually factual. Extensive experiments
on benchmarks like POPE, MME, and CHAIR show that PND achieves state-of-the-art performance with up
to 6.5% accuracy improvement, substantially reducing object hallucination while also enhancing
descriptive detail--all without requiring any model retraining. The method generalizes effectively
across diverse VLM architectures including LLaVA, InstructBLIP, InternVL, and Qwen-VL.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2448 - Breaking the Illusion - When Positive Meets Negative in Multimodal Decoding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Yubo, An, Yitong, Yang, Xin, Wuerkaixi, Abudukelimu, Cheng, Xuxin, Xie, Fengying, Jiang, Zhiguo, Liu, Cao, Zeng, Ke, Zhang, Haopeng

