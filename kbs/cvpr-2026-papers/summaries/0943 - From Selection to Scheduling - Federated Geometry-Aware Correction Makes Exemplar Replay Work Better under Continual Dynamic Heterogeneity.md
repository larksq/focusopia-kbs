---
doc_type: short
full_text: sources/0943 - From Selection to Scheduling - Federated Geometry-Aware Correction Makes Exemplar Replay Work Better under Continual Dynamic Heterogeneity.md
---

# 0943. From Selection to Scheduling: Federated Geometry-Aware Correction Makes Exemplar Replay Work Better under Continual Dynamic Heterogeneity

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Selection to Scheduling: Federated Geometry-Aware Correction Makes Exemplar Replay Work Better under Continual Dynamic Heterogeneity
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_From_Selection_to_Scheduling_Federated_Geometry-Aware_Correction_Makes_Exemplar_Replay_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_From_Selection_to_Scheduling_Federated_Geometry-Aware_Correction_Makes_Exemplar_Replay_CVPR_2026_paper.pdf

## Abstract-backed summary

Exemplar replay has become an effective strategy for mitigating catastrophic forgetting in federated
continual learning (FCL) by retaining representative samples from past tasks. Existing studies focus
on designing sample-importance estimation mechanisms to identify information-rich samples. However,
they typically overlook strategies for effectively utilizing the selected exemplars, which limits
their performance under continual dynamic heterogeneity across clients and tasks. To address this
issue, this paper proposes a federated geometry-aware correction method, termed FEAT, which
alleviates imbalance-induced representation collapse that drags rare-class features toward frequent
classes across clients. Specifically, it consists of two key modules: 1) the Geometric Structure
Alignment module performs structural knowledge distillation by aligning the pairwise angular
similarities between feature representations and their corresponding Equiangular Tight Frame
prototypes, which are fixed and shared across clients to serve as a class-discriminative reference
structure. This encourages geometric consistency across tasks and helps mitigate representation
drift; 2) the Energy-based Geometric Correction module removes task-irrelevant directional
components from feature embeddings, which reduces prediction bias toward majority classes. This
improves sensitivity to minority classes and enhances the model's robustness under class-imbalanced
data distributions. Extensive experiments on three benchmark datasets demonstrate that FEAT
substantially achieves a 4%-8% improvement in Top-1 accuracy compared to nine state-of-the-art
methods.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]

## Source note

- [[sources/0943 - From Selection to Scheduling - Federated Geometry-Aware Correction Makes Exemplar Replay Work Better under Continual Dynamic Heterogeneity]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qi, Zhuang, Tang, Ying-Peng, Meng, Lei, Chao, Guoqing, Wu, Lei, Yu, Han, Meng, Xiangxu

