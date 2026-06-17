---
doc_type: short
full_text: sources/0244 - Basis-Oriented Low-rank Transfer for Few-Shot and Test-Time Adaptation.md
---

# 0244. Basis-Oriented Low-rank Transfer for Few-Shot and Test-Time Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Basis-Oriented Low-rank Transfer for Few-Shot and Test-Time Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Basis-Oriented_Low-rank_Transfer_for_Few-Shot_and_Test-Time_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Basis-Oriented_Low-rank_Transfer_for_Few-Shot_and_Test-Time_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Adapting large pre-trained models to unseen tasks under tight data and compute budgets remains
challenging. Meta-learning approaches explicitly learn good initializations, but they require an
additional meta-training phase over many tasks, incur high training cost, and can be unstable. At
the same time, the number of task-specific pre-trained models continues to grow, yet the question of
how to transfer them to new tasks with minimal additional training remains relatively underexplored.
We propose BOLT (Basis-Oriented Low-rank Transfer), a framework that reuses existing fine-tuned
models not by merging weights, but instead by extracting an orthogonal, task-informed spectral basis
and adapting within that subspace.In the offline phase, BOLT collects dominant singular directions
from multiple task vectors and orthogonalizes them per layer to form reusable bases. In the online
phase, we freeze these bases and train only a small set of diagonal coefficients per layer for the
new task, yielding a rank-controlled update with very few trainable parameters. This design provides
(i) a strong, training-free initialization for unseen tasks, obtained by pooling source-task
coefficients--along with a lightweight rescaling step--while leveraging the shared orthogonal bases,
and (ii) a parameter-efficient fine-tuning (PEFT) path that, in our experiments, achieves robust
performance compared to common PEFT baselines as well as a representative meta-learned
initialization. Our results show that constraining adaptation to a task-informed orthogonal subspace
provides an effective alternative for unseen-task transfer.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/0244 - Basis-Oriented Low-rank Transfer for Few-Shot and Test-Time Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Junghwan, Cho, Woojin, Heo, Junhyuk, Kwon, Darongsae, Lee, Kookjin

