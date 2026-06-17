---
doc_type: short
full_text: sources/1468 - DeAR - Fine-Grained VLM Adaptation by Decomposing Attention Head Roles.md
---

# 1468. DeAR: Fine-Grained VLM Adaptation by Decomposing Attention Head Roles

**Source type:** CVPR 2026 accepted paper
**Paper title:** DeAR: Fine-Grained VLM Adaptation by Decomposing Attention Head Roles
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_DeAR_Fine-Grained_VLM_Adaptation_by_Decomposing_Attention_Head_Roles_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_DeAR_Fine-Grained_VLM_Adaptation_by_Decomposing_Attention_Head_Roles_CVPR_2026_paper.pdf

## Abstract-backed summary

Prompt learning is a dominant paradigm for adapting pre-trained Vision-Language Models (VLMs) to
downstream tasks. However, existing methods often rely on a simplistic, layer-centric view, assuming
shallow layers capture general features while deep layers handle task-specific knowledge. This
assumption results in uncontrolled interactions between learnable tokens and original tokens.
Task-specific knowledge could degrade the model's core generalization and creates a trade-off
between task adaptation and the preservation of zero-shot generalization. To address this, we
challenge the layer-centric view and propose **DeAR**, a framework that achieves fine-grained VLM
adaptation by **De**composing **A**ttention head **R**oles. We posit that the functional
specialization within VLMs occurs not between layers, but at the finer-grained level of individual
attention heads in the deeper layers. Based on this insight, we introduce a novel metric, Concept
Entropy, to systematically classify attention heads into distinct functional roles: *Attribute*,
*Generalization*, and *Mixed*. Guided by these roles, we introduce specialized attribute tokens and
a Role-Based Attention Mask mechanism to precisely control information flow, ensuring generalization
heads remain isolated from task-specific knowledge. We further incorporate a Task-Adaptive Fusion
Strategy for inference. Extensive experiments on fifteen datasets show that DeAR achieves a strong
balance between task adaptation and generalization, outperforming previous methods across various
tasks.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1468 - DeAR - Fine-Grained VLM Adaptation by Decomposing Attention Head Roles]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Yiming, Yang, Hongkun, Wang, Lionel Z., Chen, Bin, Xian, Weizhi, Teng, Jianzhi

