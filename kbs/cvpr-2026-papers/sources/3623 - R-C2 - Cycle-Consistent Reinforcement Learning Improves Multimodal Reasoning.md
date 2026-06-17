---
doc_type: source
venue: CVPR 2026
paper_index: 3623
---

# 3623. R-C2: Cycle-Consistent Reinforcement Learning Improves Multimodal Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_R-C2_Cycle-Consistent_Reinforcement_Learning_Improves_Multimodal_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_R-C2_Cycle-Consistent_Reinforcement_Learning_Improves_Multimodal_Reasoning_CVPR_2026_paper.pdf
- Authors: Zhang, Zirui, Dong, Haoyu, Pei, Kexin, Mao, Chengzhi
- Local PDF: not downloaded

## Linked summary

- [[summaries/3623 - R-C2 - Cycle-Consistent Reinforcement Learning Improves Multimodal Reasoning]]

## Concepts

- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]

## Abstract

Robust perception and reasoning require consistency across sensory modalities. Yet, current
multimodal models often violate this principle, yielding contradictory predictions for visual versus
textual representations of the same input. Rather than masking these failures with standard voting
mechanisms--which amplify systematic biases--we demonstrate that cross-modal inconsistency provides
a rich, natural signal for learning. We introduce R-C2, a reinforcement learning framework that
resolves internal conflicts by enforcing cross-modal cycle consistency. By requiring a model to
perform backward inference, switches modalities, and reliably reconstruct the answer via forward
inference, we establish a dense, label-free reward. This cyclic constraint forces the model to
autonomously align its representations. Optimizing for this structure mitigates modality-specific
errors and improves reasoning accuracy by up to 7.6 points. Our results suggest that advanced
reasoning emerges not just from scaling data, but from enforcing a structurally consistent
understanding of the world.

