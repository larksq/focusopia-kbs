---
doc_type: short
full_text: sources/0032 - Prompt-Anchored Vision-Text Distillation for Lifelong Person Re-identification.md
---

# 0032. Prompt-Anchored Vision-Text Distillation for Lifelong Person Re-identification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prompt-Anchored Vision-Text Distillation for Lifelong Person Re-identification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wen_Prompt-Anchored_Vision-Text_Distillation_for_Lifelong_Person_Re-identification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wen_Prompt-Anchored_Vision-Text_Distillation_for_Lifelong_Person_Re-identification_CVPR_2026_paper.pdf

## Abstract-backed summary

Lifelong person re-identification (LReID) aims to train a generalizable model with sequentially
collected data. However, such models often suffer from semantic drift, limited adaptability, and
catastrophic forgetting as new domains emerge. Existing exemplar-free approaches largely rely on
visual-only distillation or parameter regularization, while overlooking the potential of auxiliary
modalities, such as text, to preserve semantic stability and enable incremental plasticity. We
observe that the frozen text encoder in pretrained vision-language models can serve as a stable
semantic anchor across domains. To decouple the roles of vision and text, we propose Prompt-Anchored
vision-text Distillation (PAD), an asymmetric vision-text framework for semantic alignment and
cross-domain generalization. On the textual side, we distill prompts to preserve vision-text
alignment under a fixed semantic space, acting as a global semantic reference rather than a dominant
learning signal. On the visual side, an EMA-based teacher with an adaptive prompt pool enables
domain-wise adaptation by allocating new slots while freezing past ones. Extensive experiments show
that PAD substantially outperforms state-of-the-art methods across seen and unseen domains,
achieving a strong balance between stability and plasticity. Project page:
https://github.com/zu-zi/PAD.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/person-re-identification|Person Re-Identification]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0032 - Prompt-Anchored Vision-Text Distillation for Lifelong Person Re-identification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wen, Wen, Chen, Hao, Zhang, Shiliang

