---
doc_type: short
full_text: sources/0006 - Continual Distillation of Teachers from Different Domains.md
---

# 0006. Continual Distillation of Teachers from Different Domains

**Source type:** CVPR 2026 accepted paper
**Paper title:** Continual Distillation of Teachers from Different Domains
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Michel_Continual_Distillation_of_Teachers_from_Different_Domains_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Michel_Continual_Distillation_of_Teachers_from_Different_Domains_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep learning models continue to scale, with some requiring more storage than many large-scale
datasets. Thus, we introduce a new paradigm: Continual Distillation (CD), where a student learns
sequentially from a stream of teacher models without retaining access to earlier teachers. CD faces
two challenges: teacher training data is unavailable, and teachers have varying expertise. We show
that external unlabeled data enables Unseen Knowledge Transfer (UKT), allowing the student to
acquire information from domains not present in the training data, while known to the teacher. We
also show that sequential distillation causes Unseen Knowledge Forgetting (UKF) when transferred
knowledge is lost after training on later teachers. To better trade off between UKT and UKF, we
propose Self External Data Distillation (SE2D), a method that preserves logits on external data to
stabilize learning across heterogeneous teachers. Experiments on multiple benchmarks show that SE2D
reduces UKF and improves cross-domain generalization. The code and implementation for this work are
publicly available at: https://github.com/Nicolas1203/continual_distillation

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/0006 - Continual Distillation of Teachers from Different Domains]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Michel, Nicolas, Wang, Maorong, He, Jiangpeng, Yamasaki, Toshihiko

