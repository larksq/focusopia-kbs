---
doc_type: source
venue: CVPR 2026
paper_index: 1301
---

# 1301. Deeper Thought, Weaker Aim: Understanding and Mitigating Perceptual Impairment during Reasoning in Multimodal Large Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_Deeper_Thought_Weaker_Aim_Understanding_and_Mitigating_Perceptual_Impairment_during_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Deeper_Thought_Weaker_Aim_Understanding_and_Mitigating_Perceptual_Impairment_during_CVPR_2026_paper.pdf
- Authors: Peng, Ruiying, Wu, Xueyu, Lei, Jing, Hou, Lu, Ma, Yuanzheng, Li, Xiao-Hui
- Local PDF: not downloaded

## Linked summary

- [[summaries/1301 - Deeper Thought, Weaker Aim - Understanding and Mitigating Perceptual Impairment during Reasoning in Multimodal Large Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Multimodal large language models (MLLMs) often suffer from perceptual impairments under extended
reasoning modes, particularly in visual question answering (VQA) tasks. We identify attention
dispersion as the underlying cause: during multi-step reasoning, model's visual attention becomes
scattered and drifts away from question-relevant regions, effectively "losing focus" on the visual
input. To better understand this phenomenon, we analyze the attention maps of MLLMs and observe that
reasoning prompts significantly reduce attention to regions critical for answering the question. We
further find a strong correlation between model's overall attention on image tokens and the spatial
dispersiveness of model's attention within the image. Leveraging this insight, we propose a
training-free Visual Region-Guided Attention (VRGA) framework that selects visual heads based on an
entropy-focus criterion and reweights their attention, effectively guiding the model to focus on
question-relevant regions during reasoning. Extensive experiments on vision-language benchmarks
demonstrate that our method effectively alleviates perceptual degradation, leading to improvements
in visual grounding and reasoning accuracy, while offering interpretable insights into how MLLMs
process visual information.

