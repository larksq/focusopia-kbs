---
doc_type: short
full_text: sources/1975 - SelecTKD - Selective Token-Weighted Knowledge Distillation for LLMs.md
---

# 1975. SelecTKD: Selective Token-Weighted Knowledge Distillation for LLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** SelecTKD: Selective Token-Weighted Knowledge Distillation for LLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_SelecTKD_Selective_Token-Weighted_Knowledge_Distillation_for_LLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_SelecTKD_Selective_Token-Weighted_Knowledge_Distillation_for_LLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Knowledge distillation (KD) is a standard route to compress Large Language Models (LLMs) into
compact students, yet most pipelines uniformly apply token-wise loss regardless of teacher
confidence. This indiscriminate supervision amplifies noisy, high-entropy signals and is especially
harmful under large teacher-student capacity gaps. We introduce SelecTKD, a plug-and-play Selective
Token-Weighted distillation framework that shifts the focus from "how to measure divergence" to
"where to apply learning". At each step, the student proposes tokens that are verified by the
teacher through a robust propose-and-verify procedure with two variants: greedy Top-k and non-greedy
Spec-k. Accepted tokens receive full loss, while rejected tokens are masked or down-weighted. This
objective-agnostic design works with on- and off-policy data, induces an implicit curriculum
quantified by Token Acceptance Rate (TAR), and stabilizes optimization. Across instruction
following, mathematical reasoning, code generation, and a VLM setting, SelecTKD consistently
improves strong baselines and achieves state-of-the-art results for small models without
architectural changes or extra reference models.

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/1975 - SelecTKD - Selective Token-Weighted Knowledge Distillation for LLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Haiduo, Song, Jiangcheng, Zhang, Yadong, Ren, Pengju

