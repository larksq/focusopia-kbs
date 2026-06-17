---
doc_type: short
full_text: sources/3014 - Multimodal Continual Instruction Tuning with Dynamic Gradient Guidance.md
---

# 3014. Multimodal Continual Instruction Tuning with Dynamic Gradient Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multimodal Continual Instruction Tuning with Dynamic Gradient Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Multimodal_Continual_Instruction_Tuning_with_Dynamic_Gradient_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Multimodal_Continual_Instruction_Tuning_with_Dynamic_Gradient_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal continual instruction tuning enables multimodal large language models to sequentially
adapt to new tasks while building upon previously acquired knowledge. However, this continual
learning paradigm faces the significant challenge of catastrophic forgetting, where learning new
tasks leads to performance degradation on previous ones. In this paper, we introduce a novel insight
into catastrophic forgetting by conceptualizing it as a problem of missing gradients from old tasks
during new task learning. Our approach approximates these missing gradients by leveraging the
geometric properties of the parameter space, specifically using the directional vector between
current parameters and previously optimal parameters as gradient guidance. This approximated
gradient can be further integrated with real gradients from a limited replay buffer and regulated by
a Bernoulli sampling strategy that dynamically balances model stability and plasticity. Extensive
experiments on multimodal continual instruction tuning datasets demonstrate that our method achieves
state-of-the-art performance without model expansion, effectively mitigating catastrophic forgetting
while maintaining a compact architecture.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3014 - Multimodal Continual Instruction Tuning with Dynamic Gradient Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Songze, Gao, Mingyu, Su, Tonghua, Zhang, Xu-Yao, Wang, Zhongjie

