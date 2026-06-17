---
doc_type: short
full_text: sources/3471 - Predictive Regularization Against Visual Representation Degradation in Multimodal Large Language Models.md
---

# 3471. Predictive Regularization Against Visual Representation Degradation in Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Predictive Regularization Against Visual Representation Degradation in Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Predictive_Regularization_Against_Visual_Representation_Degradation_in_Multimodal_Large_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Predictive_Regularization_Against_Visual_Representation_Degradation_in_Multimodal_Large_Language_CVPR_2026_paper.pdf

## Abstract-backed summary

While Multimodal Large Language Models (MLLMs) excel at vision-language tasks, the cost of their
language-driven training on internal visual foundational competence remains unclear. In this paper,
we conduct a detailed diagnostic analysis to unveil a pervasive issue: visual representation
degradation in MLLMs. Specifically, we find that compared to the initial visual features, the visual
representation in the middle layers of LLM exhibits both a degradation in global function and patch
structure. We attribute this phenomenon to a visual sacrifice driven by the singular text-generation
objective, where the model compromises its visual fidelity to optimize for answer generation. We
argue that a robust MLLM requires both strong cross-modal reasoning and core visual competence, and
propose Predictive Regularization (PRe) to force degraded intermediate features to predict initial
visual features, thereby maintaining the inherent visual attributes of the MLLM's internal
representations. Extensive experiments confirm that mitigating this visual degradation effectively
boosts vision-language performance, underscoring the critical importance of fostering robust
internal visual representations within MLLMs for comprehensive multimodal understanding.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3471 - Predictive Regularization Against Visual Representation Degradation in Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Enguang, Wang, Qiang, Wu, Yuanchen, Yan, Ke, Yuan, Xinbin, Ding, Shouhong, Liu, Xialei, Cheng, Ming-Ming

