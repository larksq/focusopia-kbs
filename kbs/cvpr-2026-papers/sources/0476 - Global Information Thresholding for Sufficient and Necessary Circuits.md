---
doc_type: source
venue: CVPR 2026
paper_index: 476
---

# 0476. Global Information Thresholding for Sufficient and Necessary Circuits

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cho_Global_Information_Thresholding_for_Sufficient_and_Necessary_Circuits_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cho_Global_Information_Thresholding_for_Sufficient_and_Necessary_Circuits_CVPR_2026_paper.pdf
- Authors: Cho, Jegyeong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0476 - Global Information Thresholding for Sufficient and Necessary Circuits]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/self-supervised-point-cloud-learning|Self-Supervised Point Cloud Learning]]

## Abstract

Mechanistic interpretability seeks circuits that are both sufficient on their own and necessary to a
model's behavior under intervention, yet many circuit-discovery pipelines still rely on manually
fixed circuit budgets. We propose a procedure that scores edges with sign-preserving integrated
gradients and then chooses a single global cutoff by a performance-retention criterion for circuit
selection. This makes circuit size a consequence of retained behavior rather than a manually
selected budget. On the Mechanistic Interpretability Benchmark, this retention-calibrated
thresholding yields circuits that are competitive on CPR/CMD across multiple tasks and models. On
our GPT-2 IOI probability-space diagnostic, it improves sufficiency relative to the EAP-IG baseline
while also improving the reported necessity diagnostics. Threshold ablations and stability checks
further show that the selected operating point yields the best overall balance between
self-sufficiency and necessity-oriented diagnostics.

