---
doc_type: short
full_text: sources/2332 - DGS - Dual Gradient and Semantic-Shift Guided Low-Rank Adaptation for Class Incremental Learning.md
---

# 2332. DGS: Dual Gradient and Semantic-Shift Guided Low-Rank Adaptation for Class Incremental Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** DGS: Dual Gradient and Semantic-Shift Guided Low-Rank Adaptation for Class Incremental Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DGS_Dual_Gradient_and_Semantic-Shift_Guided_Low-Rank_Adaptation_for_Class_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DGS_Dual_Gradient_and_Semantic-Shift_Guided_Low-Rank_Adaptation_for_Class_CVPR_2026_paper.pdf

## Abstract-backed summary

In Class-Incremental Learning (CIL), parameter efficient fine-tuning applied to Pre-trained Models
(PTMs) remain vulnerable to catastrophic forgetting as they adapt to new tasks. The prevalent
strategy to mitigate catastrophic forgetting is to constrain gradients within the orthogonal
subspaces of past tasks, while rigid gradient constraints hinder plasticity. In this paper, we
propose a novel CIL framework, Dual Gradient and Semantic-Shift Guided Low-Rank Adaptation (DGS),
that balances stability and plasticity via gradient fusion and maintains representation consistency
through classifier and patch-token alignment. Specifically, our method introduces the Dual Gradient
update strategy that first derives a base subspace projection from the PTMs and then fuses
task-specific LoRA gradients with their aligned counterparts through interpolated combination. This
design promotes knowledge retention without sacrificing task-specific expressiveness. Furthermore,
we employ a Classifier Alignment mechanism with Semantic shift estimation which is based on the
calibrated prototype statistics to mitigate classifier shift, and introduce a novel Patch-level
Alignment loss to preserve feature consistency across tasks. Extensive experiments on six standard
benchmarks demonstrate that our approach consistently outperforms existing CIL methods, highlighting
its effectiveness and generalization capability in continual learning scenarios.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2332 - DGS - Dual Gradient and Semantic-Shift Guided Low-Rank Adaptation for Class Incremental Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Kai, Li, Jiafeng, He, Lianghua, Wen, Ying

