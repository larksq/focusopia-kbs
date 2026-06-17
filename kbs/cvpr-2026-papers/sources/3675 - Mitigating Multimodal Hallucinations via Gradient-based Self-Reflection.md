---
doc_type: source
venue: CVPR 2026
paper_index: 3675
---

# 3675. Mitigating Multimodal Hallucinations via Gradient-based Self-Reflection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Mitigating_Multimodal_Hallucinations_via_Gradient-based_Self-Reflection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Mitigating_Multimodal_Hallucinations_via_Gradient-based_Self-Reflection_CVPR_2026_paper.pdf
- Authors: Wang, Shan, Shen, Maying, Chang, Nadine, Nguyen, Chuong, Li, Hongdong, Alvarez, Jose M.
- Local PDF: not downloaded

## Linked summary

- [[summaries/3675 - Mitigating Multimodal Hallucinations via Gradient-based Self-Reflection]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Multimodal large language models (MLLMs) achieve strong performance across diverse tasks but remain
prone to hallucinations, where outputs are not grounded in visual inputs. This issue can be
attributed to two main biases: text-visual bias, the overreliance on prompts and prior outputs, and
co-occurrence bias, spurious correlations between frequently paired objects. We propose
Gradient-based Influence-Aware Constrained Decoding (GACD), an inference-based method, that
addresses both biases without auxiliary models, and is readily applicable to existing models without
finetuning. The core of our approach is bias estimation, which uses first-order Taylor gradients to
understand the contribution of individual tokens--visual features and text tokens--to the current
output. Based on this analysis, GACD mitigates hallucinations through two components: (1)
suppressing spurious visual features correlated with the output objects, and (2) rebalancing
cross-modal contributions by strengthening visual features relative to text. Experiments across
multiple benchmarks demonstrate that GACD effectively reduces hallucinations and improves the visual
grounding of MLLMs outputs.

