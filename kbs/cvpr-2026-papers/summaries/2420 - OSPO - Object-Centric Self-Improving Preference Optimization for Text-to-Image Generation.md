---
doc_type: short
full_text: sources/2420 - OSPO - Object-Centric Self-Improving Preference Optimization for Text-to-Image Generation.md
---

# 2420. OSPO: Object-Centric Self-Improving Preference Optimization for Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** OSPO: Object-Centric Self-Improving Preference Optimization for Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Oh_OSPO_Object-Centric_Self-Improving_Preference_Optimization_for_Text-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Oh_OSPO_Object-Centric_Self-Improving_Preference_Optimization_for_Text-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Multimodal Large Language Models (MLLMs) have enabled unified multimodal
understanding and generation. However, they still struggle with fine-grained text-image alignment,
often failing to faithfully depict objects with correct attributes such as color, shape, and spatial
relationships. To mitigate this issue, previous studies have explored preference optimization
methods such as DPO and GRPO, but these approaches incur substantial computational cost, both in
constructing preference data and in performing optimization. This has motivated self-improving
preference optimization approaches, in which the MLLM autonomously generates its own training data,
self-estimates preference feedback, and self-optimizes using the resulting self-constructed
preference pairs. However, existing self-improving methods still overlook fine-grained, object-level
semantics, allowing object hallucination to persist. To tackle this problem, we propose
Object-centric Self-improving Preference Optimization (OSPO), a self-improving framework designed to
enhance object-level text-image alignment. OSPO explicitly constructs object-centric preference data
without relying on any external data or models. We also introduce a new approach that leverages
attention-based object masks together with an object-weighted SimPO loss to enhance object-specific
fidelity. Extensive experiments on three compositional image generation benchmarks demonstrate that
OSPO significantly improves fine-grained alignment and reduces object hallucination, outperforming
prior self-improving methods and even specialized diffusion-based text-to-image models.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2420 - OSPO - Object-Centric Self-Improving Preference Optimization for Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Oh, Yoonjin, Kim, Yongjin, Kim, Hyomin, Chi, Donghwan, Kim, Sungwoong

