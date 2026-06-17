---
doc_type: short
full_text: sources/3938 - Evolving Contextual Safety in Multi-Modal Large Language Models via Inference-Time Self-Reflective Memory.md
---

# 3938. Evolving Contextual Safety in Multi-Modal Large Language Models via Inference-Time Self-Reflective Memory

**Source type:** CVPR 2026 accepted paper
**Paper title:** Evolving Contextual Safety in Multi-Modal Large Language Models via Inference-Time Self-Reflective Memory
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Evolving_Contextual_Safety_in_Multi-Modal_Large_Language_Models_via_Inference-Time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Evolving_Contextual_Safety_in_Multi-Modal_Large_Language_Models_via_Inference-Time_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-modal Large Language Models (MLLMs) have achieved remarkable performance across a wide range
of visual reasoning tasks, yet their vulnerability to safety risks remains a pressing concern. While
prior research primarily focuses on jailbreak defenses that detect and refuse explicitly unsafe
inputs, such approaches often overlook contextual safety, which requires models to distinguish
subtle contextual differences between scenarios that may appear similar but diverge significantly in
safety intent. In this work, we present MM-SafetyBench++, a carefully curated benchmark designed for
contextual safety evaluation. Specifically, for each unsafe image-text pair, we construct a
corresponding safe counterpart through minimal modifications that flip the user intent while
preserving the underlying contextual meaning, enabling controlled evaluation of whether models can
adapt their safety behaviors based on contextual understanding. Further, we introduce EchoSafe, a
training-free framework that maintains a self-reflective memory bank to accumulate and retrieve
safety insights from prior interactions. By integrating relevant past experiences into current
prompts, EchoSafe enables context-aware reasoning and continual evolution of safety behavior during
inference. Extensive experiments on various multi-modal safety benchmarks demonstrate that EchoSafe
consistently achieves superior performance, establishing a strong baseline for advancing contextual
safety in MLLMs. All benchmark data and code will be made publicly accessible upon acceptance.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/3938 - Evolving Contextual Safety in Multi-Modal Large Language Models via Inference-Time Self-Reflective Memory]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Ce, He, Jinxi, He, Junyi, Sycara, Katia, Xie, Yaqi

