---
doc_type: short
full_text: sources/2409 - Low-Rank Test-Time Training for Pre-Trained Point Cloud Models.md
---

# 2409. Low-Rank Test-Time Training for Pre-Trained Point Cloud Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Low-Rank Test-Time Training for Pre-Trained Point Cloud Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Low-Rank_Test-Time_Training_for_Pre-Trained_Point_Cloud_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Low-Rank_Test-Time_Training_for_Pre-Trained_Point_Cloud_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-time training (TTT) enhances the robustness of pretrained models to out-of-distribution (OOD)
data through auxiliary self-supervised tasks, without requiring labeled samples. However, existing
TTT methods predominantly rely on decoder-based auxiliary objectives, which suffer from inefficient
adaptation and weak coupling with the primary task. To solve these limitations, we revisit the
mechanism of test-time training by analyzing masking-based pretrained models to uncover the
fundamental source of their OOD robustness. Our investigation reveals that their generalization
capability stems from a latent feature-level structural invariance, the consistency of encoded
representations under masked perturbations. Building on this insight, we introduce LoTT-PC, a
lightweight LoRA-based framework that operationalizes this invariance-preserving principle for 3D
point cloud classification. LoTT-PC consists of two main components: (1) low-rank modulation units
for parameter-efficient adaptation, and (2) a permutation-invariant alignment mechanism that
enforces representation consistency through masked feature alignment. Extensive experiments on
multiple benchmarks demonstrate that this unified design enables pretrained point cloud models to
self-tune rapidly and reliably across diverse OOD scenarios, outperforming state-of-the-art methods
by an average of 2.7% in accuracy under various corruption types.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/2409 - Low-Rank Test-Time Training for Pre-Trained Point Cloud Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Ouyangzi, Shao, Feifei, Li, Kexin, Luo, Yawei, Song, Zikai, Liu, Ping, Zhang, Fengda, Wang, Hongwei, Xiao, Jun

