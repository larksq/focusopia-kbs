---
doc_type: short
full_text: sources/0435 - VOLD - Reasoning Transfer from LLMs to Vision-Language Models via On-Policy Distillation.md
---

# 0435. VOLD: Reasoning Transfer from LLMs to Vision-Language Models via On-Policy Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VOLD: Reasoning Transfer from LLMs to Vision-Language Models via On-Policy Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bousselham_VOLD_Reasoning_Transfer_from_LLMs_to_Vision-Language_Models_via_On-Policy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bousselham_VOLD_Reasoning_Transfer_from_LLMs_to_Vision-Language_Models_via_On-Policy_CVPR_2026_paper.pdf

## Abstract-backed summary

Training vision-language models (VLMs) for complex reasoning remains a challenging task, i.a. due to
the scarcity of high-quality image-text reasoning data. Conversely, text-based reasoning resources
are abundant and scalable, but it is still an open question how to leveraging them for VLM
reasoning. To address this problem, we propose VOLD, a framework to transfer reasoning capabilities
from text-only teacher models to VLM student models. To this end, VOLD combines reinforcement
learning via Group Relative Policy Optimization (GRPO) with on-policy distillation, which allows the
student reasoning traces to be guided by the teacher model, resulting in a significant gain over
using GRPO alone.We further show that a cold-start alignment is essential for an effective transfer
during the online training phase in this scenario and that without sufficient distributional
alignment between teacher and student, on-policy distillation fails to provide meaningful
guidance.We evaluate VOLD across diverse benchmarks including MMMU-Pro, MathVision, MathVista, and
LogicVista, showing that VOLD outperforms the baseline model significantly and improves over the
state of the art by a margin.Our ablation shows the importance of a cold-start alignment via SFT for
on-policy distillation with a text-only teacher

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0435 - VOLD - Reasoning Transfer from LLMs to Vision-Language Models via On-Policy Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bousselham, Walid, Kuehne, Hilde, Schmid, Cordelia

