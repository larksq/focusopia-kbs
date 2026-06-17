---
doc_type: short
full_text: sources/0020 - Reallocating Attention Across Layers to Reduce Multimodal Hallucination.md
---

# 0020. Reallocating Attention Across Layers to Reduce Multimodal Hallucination

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reallocating Attention Across Layers to Reduce Multimodal Hallucination
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Reallocating_Attention_Across_Layers_to_Reduce_Multimodal_Hallucination_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Reallocating_Attention_Across_Layers_to_Reduce_Multimodal_Hallucination_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large reasoning models (MLRMs) often suffer from hallucinations that stem not only from
insufficient visual grounding but also from imbalanced allocation between perception and reasoning
processes. Building upon recent interpretability findings suggesting a staged division of attention
across layers, we analyze how this functional misalignment leads to two complementary failure modes:
perceptual bias in shallow layers and reasoning drift in deeper layers. To alleviate these issues,
we propose Functional Head Identification and Class-Conditioned Rescaling, a lightweight,
training-free plugin that identifies perception- and reasoning-oriented heads and adaptively
rebalances their layerwise contributions. Our method improves reasoning consistency and visual
faithfulness without retraining or any architectural modification. Evaluations across three
representative MLRMs and five multimodal reasoning benchmarks show an average 4.2 percentage-point
gain, with less than 1% additional computation and only 9% baseline latency. Beyond empirical
improvements, our study provides an interpretable perspective on regulating cross-layer functional
dynamics to enhance the reliability of multimodal reasoning.

## Key concepts

- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0020 - Reallocating Attention Across Layers to Reduce Multimodal Hallucination]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Haolang, Chu, Bolun, Fu, WeiYe, Nan, Guoshun, Liu, Junning, Pan, Minghui, Li, Qiankun, Yu, Yi, Wang, Hua, Wang, Kun

