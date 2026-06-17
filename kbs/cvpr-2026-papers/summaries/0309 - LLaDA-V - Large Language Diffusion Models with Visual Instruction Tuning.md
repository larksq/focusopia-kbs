---
doc_type: short
full_text: sources/0309 - LLaDA-V - Large Language Diffusion Models with Visual Instruction Tuning.md
---

# 0309. LLaDA-V: Large Language Diffusion Models with Visual Instruction Tuning

**Source type:** CVPR 2026 accepted paper
**Paper title:** LLaDA-V: Large Language Diffusion Models with Visual Instruction Tuning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/You_LLaDA-V_Large_Language_Diffusion_Models_with_Visual_Instruction_Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/You_LLaDA-V_Large_Language_Diffusion_Models_with_Visual_Instruction_Tuning_CVPR_2026_paper.pdf

## Abstract-backed summary

In this work, we introduce LLaDA-V, a purely diffusion-based Multimodal Large Language Model (MLLM)
that integrates visual instruction tuning with masked diffusion models, representing a departure
from the autoregressive paradigms dominant in current multimodal approaches. Built upon LLaDA, a
representative large language diffusion model, LLaDA-V incorporates a vision encoder and MLP
connector that projects visual features into the language embedding space, leveraging diffusion
language models' bidirectional attention to capture spatial relationships in visual data more
effectively than causal, sequential processing. Our empirical investigation reveals several
intriguing results: First, LLaDA-V demonstrates promising multimodal performance despite its
language model being weaker on purely textual tasks than counterparts like LLaMA3-8B and Qwen2-7B.
When trained on the same instruction data, LLaDA-V is highly competitive with LLaMA3-V across
multimodal tasks and shows promising data scaling behavior on several benchmarks. It also narrows
the performance gap to Qwen2-VL, suggesting the effectiveness of its architecture for multimodal
tasks. Second, LLaDA-V achieves state-of-the-art performance in multimodal understanding compared to
existing purely diffusion-based MLLMs. Our findings suggest that large language diffusion models
show promise in multimodal contexts and warrant further investigation. To facilitate future
research, we open-source LLaDA-V together with its training and evaluation code at
https://github.com/ML-GSAI/LLaDA-V.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0309 - LLaDA-V - Large Language Diffusion Models with Visual Instruction Tuning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: You, Zebin, Nie, Shen, Zhang, Xiaolu, ZHOU, JUN, Lu, Zhiwu, Wen, Ji-Rong, Li, Chongxuan

