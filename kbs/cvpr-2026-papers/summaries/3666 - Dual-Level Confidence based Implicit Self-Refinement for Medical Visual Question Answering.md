---
doc_type: short
full_text: sources/3666 - Dual-Level Confidence based Implicit Self-Refinement for Medical Visual Question Answering.md
---

# 3666. Dual-Level Confidence based Implicit Self-Refinement for Medical Visual Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dual-Level Confidence based Implicit Self-Refinement for Medical Visual Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_Dual-Level_Confidence_based_Implicit_Self-Refinement_for_Medical_Visual_Question_Answering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_Dual-Level_Confidence_based_Implicit_Self-Refinement_for_Medical_Visual_Question_Answering_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical visual question answering models often face potential train-test distribution shifts that
hinder generalization across unseen imaging and linguistic patterns. To address this challenge, we
propose a dual-level confidence based framework (DuCoR) that achieves implicit self-refinement
through iterative pseudo-supervised optimization. Instead of relying on fixed pseudo answers, the
model progressively refines its predictions by estimating their reliability from two complementary
perspectives. A loss-level confidence captures the reliability of supervision by modeling clean and
noisy loss distributions, while a feature-level confidence measures the semantic coherence between
sample representations and their pseudo-answer conditioned prototypes. Since these two confidences
originate from distinct information sources, including the supervision signal and the input
semantics, they provide mutually corrective cues. They are adaptively fused to derive per-sample
reliability weights that guide pseudo-supervised optimization toward better alignment with the
target distribution. Extensive experiments on multiple medical VQA benchmarks show that our method
achieves superior performance and exhibits improved cross-domain generalization over fully
supervised baseline.

## Key concepts

- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/3666 - Dual-Level Confidence based Implicit Self-Refinement for Medical Visual Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Meihong, Zheng, Yefeng

