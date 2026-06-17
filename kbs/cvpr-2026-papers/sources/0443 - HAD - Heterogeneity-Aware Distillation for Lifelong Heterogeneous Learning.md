---
doc_type: source
venue: CVPR 2026
paper_index: 443
---

# 0443. HAD: Heterogeneity-Aware Distillation for Lifelong Heterogeneous Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_HAD_Heterogeneity-Aware_Distillation_for_Lifelong_Heterogeneous_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_HAD_Heterogeneity-Aware_Distillation_for_Lifelong_Heterogeneous_Learning_CVPR_2026_paper.pdf
- Authors: Zhang, Xuerui, Wang, Xuehao, Zhuang, Zhan, Zhao, Linglan, Li, Ziyue, Zhang, Xinmin, Song, Zhihuan, Zhang, Yu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0443 - HAD - Heterogeneity-Aware Distillation for Lifelong Heterogeneous Learning]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/federated-learning|Federated Learning]]

## Abstract

Lifelong learning aims to preserve knowledge acquired from previous tasks while incorporating
knowledge from a sequence of new tasks. However, most prior work explores only streams of
homogeneous tasks (*e.g.*, only classification tasks) and neglects the scenario of learning across
heterogeneous tasks that possess different structures of outputs. In this work, we formalize this
broader setting as lifelong heterogeneous learning (LHL).Departing from conventional lifelong
learning, the task sequence of LHL spans different task types, and the learner needs to retain
heterogeneous knowledge for different output space structures.To instantiate the LHL, we focus on
LHL in the context of dense prediction (LHL4DP), a realistic and challenging scenario.To this end,
we propose the Heterogeneity-Aware Distillation (HAD) method, an exemplar-free approach that
preserves previously gained heterogeneous knowledge by self-distillation in each training phase.The
proposed HAD comprises two complementary components, including a distribution-balanced
heterogeneity-aware distillation loss to alleviate the global imbalance of prediction distribution
and a salience-guided heterogeneity-aware distillation loss that concentrates learning on
informative edge pixels extracted with the Sobel operator.Extensive experiments demonstrate that the
proposed HAD method significantly outperforms existing methods in this new scenario.

