---
doc_type: source
venue: CVPR 2026
paper_index: 1789
---

# 1789. Preference-Aligned LoRA Merging: Preserving Subspace Coverage and Addressing Directional Anisotropy

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_Preference-Aligned_LoRA_Merging_Preserving_Subspace_Coverage_and_Addressing_Directional_Anisotropy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_Preference-Aligned_LoRA_Merging_Preserving_Subspace_Coverage_and_Addressing_Directional_Anisotropy_CVPR_2026_paper.pdf
- Authors: Jeong, Wooseong, Lee, Wonyoung, Yoon, Kuk-Jin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1789 - Preference-Aligned LoRA Merging - Preserving Subspace Coverage and Addressing Directional Anisotropy]]

## Concepts

- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/token-compression|Token Compression]]

## Abstract

Merging multiple Low-Rank Adaptation (LoRA) modules is promising for constructing general-purpose
systems, yet challenging because LoRA update directions span different subspaces and contribute
unevenly. When merged naively, such mismatches can weaken the directions most critical to certain
task losses while overemphasizing relatively less important ones, ultimately reducing the model's
ability to represent all tasks faithfully. We revisit this problem through two perspectives:
subspace coverage, which captures how broadly LoRA directions cover diverse representational
directions, and anisotropy, which reflects the imbalance of influence across those directions. We
propose TARA-Merging (Task-Rank Anisotropy Alignment), which aligns merging weights using a
preference-weighted cross-entropy pseudo-loss while preserving task-relevant LoRA subspaces. This
ensures broad subspace coverage and mitigates anisotropy via direction-wise reweighting. Across
eight vision and six NLI benchmarks, TARA-Merging consistently outperforms vanilla and LoRA-aware
baselines, demonstrating strong robustness and generalization, and highlighting the importance of
addressing both subspace coverage and anisotropy in LoRA merging.

