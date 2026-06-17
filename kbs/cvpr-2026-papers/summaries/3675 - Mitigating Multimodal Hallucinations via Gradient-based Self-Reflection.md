---
doc_type: short
full_text: sources/3675 - Mitigating Multimodal Hallucinations via Gradient-based Self-Reflection.md
---

# 3675. Mitigating Multimodal Hallucinations via Gradient-based Self-Reflection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mitigating Multimodal Hallucinations via Gradient-based Self-Reflection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Mitigating_Multimodal_Hallucinations_via_Gradient-based_Self-Reflection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Mitigating_Multimodal_Hallucinations_via_Gradient-based_Self-Reflection_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3675 - Mitigating Multimodal Hallucinations via Gradient-based Self-Reflection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Shan, Shen, Maying, Chang, Nadine, Nguyen, Chuong, Li, Hongdong, Alvarez, Jose M.

