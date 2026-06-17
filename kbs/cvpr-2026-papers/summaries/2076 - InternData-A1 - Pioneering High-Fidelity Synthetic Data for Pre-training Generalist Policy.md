---
doc_type: short
full_text: sources/2076 - InternData-A1 - Pioneering High-Fidelity Synthetic Data for Pre-training Generalist Policy.md
---

# 2076. InternData-A1: Pioneering High-Fidelity Synthetic Data for Pre-training Generalist Policy

**Source type:** CVPR 2026 accepted paper
**Paper title:** InternData-A1: Pioneering High-Fidelity Synthetic Data for Pre-training Generalist Policy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tian_InternData-A1_Pioneering_High-Fidelity_Synthetic_Data_for_Pre-training_Generalist_Policy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tian_InternData-A1_Pioneering_High-Fidelity_Synthetic_Data_for_Pre-training_Generalist_Policy_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent work explores how real and synthetic data contribute to VLA model generalization. While the
\pi-series model has shown the strong effectiveness of large-scale real-robot pre-training,
synthetic data has not previously demonstrated comparable capability at scale.This paper provides
the first evidence that synthetic data alone can match the performance of the strongest \pi-dataset
in pre-training a VLA model, revealing the substantial value of large-scale simulation.The resulting
model also exhibits surprisingly strong zero-shot sim-to-real transfer on several challenging
tasks.Our synthetic dataset, InternData-A1, contains over 630k trajectories and 7,433 hours across 4
embodiments, 18 skills, 70 tasks, and 227 scenes, covering rigid, articulated, deformable, and
fluid-object manipulation. It is generated through a highly autonomous, fully decoupled, and
compositional simulation pipeline that enables flexible task assembly, long-horizon skill
composition, and heterogeneous embodiments with minimal manual tuning.Using the same architecture as
\pi_0, we pre-train a model entirely on InternData-A1 and find that it matches the official \pi_0
across 49 simulation tasks, 5 real-world tasks, and 4 long-horizon dexterous tasks.We will
open-source both the dataset and the generation pipeline to broaden access to large-scale robotic
data and to lower the barrier to scalable data creation for embodied AI research.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2076 - InternData-A1 - Pioneering High-Fidelity Synthetic Data for Pre-training Generalist Policy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tian, Yang, Yang, Yuyin, Xie, Yiman, Cai, Zetao, Shi, Xu, Gao, Ning, Liu, Hangxu, Jiang, Xuekun, Qiu, Zherui, Yuan, Feng, Li, Yaping, Wang, Ping, Cai, Junhao, Zeng, Jia, Dong, Hao, Pang, Jiangmiao

