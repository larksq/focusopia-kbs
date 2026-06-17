---
doc_type: short
full_text: sources/4050 - Sparse Spectral LoRA - Routed Experts for Medical VLMs.md
---

# 4050. Sparse Spectral LoRA: Routed Experts for Medical VLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sparse Spectral LoRA: Routed Experts for Medical VLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nejatimanzari_Sparse_Spectral_LoRA_Routed_Experts_for_Medical_VLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nejatimanzari_Sparse_Spectral_LoRA_Routed_Experts_for_Medical_VLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (VLMs) excel on general benchmarks but often lack robustness in medical
imaging, where heterogeneous supervision induces cross-dataset interference and sensitivity to data
regime (i.e., how the supervisory signals are mixed). In realistic clinical workflows, data and
tasks arrive sequentially, so naive continual training further leads to catastrophic forgetting. To
address these challenges, we propose MedQwen, a parameter-efficient medical VLM that couples a
spectrally routed Mixture-of-Experts (MoE) with a theoretically grounded scaling rule that aligns
low-rank updates with a full-rank, fully fine-tuned MoE, without changing the base architecture.
Concretely, we initialize each expert from non-overlapping singular value decomposition (SVD)
segments of the pretrained weight and introduce a residual compensation and scaling scheme to enable
stable expert specialization and consistent routing under distribution shift.Across 23 medical
datasets covering visual question answering, report generation, radiology classification, and
hallucination mitigation, MedQwen achieves strong, reliable performance: it approaches full
fine-tuning on zero-shot classification with 339xfewer trainable parameters, and reduces sequential
forgetting to ~5% where strong baselines degrade by >20-50%.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-vision-language-learning|Medical Vision-Language Learning]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/4050 - Sparse Spectral LoRA - Routed Experts for Medical VLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nejatimanzari, Omid, Asgariandehkordi, Hojat, Koleilat, Taha, Xiao, Yiming, Rivaz, Hassan

