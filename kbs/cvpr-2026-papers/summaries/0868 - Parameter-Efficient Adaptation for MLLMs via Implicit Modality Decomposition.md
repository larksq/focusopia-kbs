---
doc_type: short
full_text: sources/0868 - Parameter-Efficient Adaptation for MLLMs via Implicit Modality Decomposition.md
---

# 0868. Parameter-Efficient Adaptation for MLLMs via Implicit Modality Decomposition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Parameter-Efficient Adaptation for MLLMs via Implicit Modality Decomposition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Parameter-Efficient_Adaptation_for_MLLMs_via_Implicit_Modality_Decomposition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Parameter-Efficient_Adaptation_for_MLLMs_via_Implicit_Modality_Decomposition_CVPR_2026_paper.pdf

## Abstract-backed summary

Parameter-efficient fine-tuning (PEFT) has become a compelling approach for adapting large language
models (LLMs) into multimodal large language models (MLLMs), enabling them to handle diverse
modalities with substantially lower memory and computational costs. However, most existing PEFT
methods neglect the issue of modality-imbalanced learning, which is characterized by the excessive
dominance of text modality in updating parameters, thus incurring insufficient learning of non-text
modalities and leading to performance degradation. To address this issue, we propose a novel
parameter-efficient adaptation method for MLLMs, namely Implicit Modality Decomposition (IMoD),
based on LoRA. It firstly decomposes the learnable parameters into the non-overlapped text-specific,
non-text-specific and modality-sharing components, thereby alleviating modality imbalance. To
further guide the optimization of these components toward specific modalities, we propose
Modality-Specific Decoupling Constraint that suppresses cross-modal interference among
modality-specific parameters, and Modality-Agnostic Alignment Constraint that encourages
modality-sharing component to capture well-aligned, modality-invariant semantics. Extensive
experiments across diverse multimodal settings and LLM architectures demonstrate that our method
consistently delivers significant performance gains, particularly achieving an averaged 3.3%
improvements on the audio-visual-text tasks without sacrificing the parameter and inference
efficiency. Code is available at https://github.com/mmffzzz/IMoD.git.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/0868 - Parameter-Efficient Adaptation for MLLMs via Implicit Modality Decomposition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Mingfang, Wang, Yunhong, Wang, Lu, Chen, Jiaxin

