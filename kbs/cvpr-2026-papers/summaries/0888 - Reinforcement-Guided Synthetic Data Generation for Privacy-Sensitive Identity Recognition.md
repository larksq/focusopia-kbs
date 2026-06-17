---
doc_type: short
full_text: sources/0888 - Reinforcement-Guided Synthetic Data Generation for Privacy-Sensitive Identity Recognition.md
---

# 0888. Reinforcement-Guided Synthetic Data Generation for Privacy-Sensitive Identity Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reinforcement-Guided Synthetic Data Generation for Privacy-Sensitive Identity Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_Reinforcement-Guided_Synthetic_Data_Generation_for_Privacy-Sensitive_Identity_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_Reinforcement-Guided_Synthetic_Data_Generation_for_Privacy-Sensitive_Identity_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

High-fidelity generative models are increasingly needed in privacy-sensitive scenarios, where access
to data is severely restricted due to regulatory and copyright constraints. This scarcity hampers
model development--ironically, in settings where generative models are most needed to compensate for
the lack of data. This creates a self-reinforcing challenge: limited data leads to poor generative
models, which in turn fail to mitigate data scarcity. To break this cycle, we propose a
reinforcement-guided synthetic data generation framework that adapts general-domain generative
priors to privacy-sensitive identity recognition tasks. We first perform a cold-start adaptation to
align a pretrained generator with the target domain, establishing semantic relevance and initial
fidelity. Building on this foundation, we introduce a multi-objective reward that jointly optimizes
semantic consistency, coverage diversity, and expression richness, guiding the generator to produce
both realistic and task-effective samples. During downstream training, a dynamic sample selection
mechanism further prioritizes high-utility synthetic samples, enabling adaptive data scaling and
improved domain alignment. Extensive experiments on benchmark datasets demonstrate that our
framework significantly improves both generation fidelity and classification accuracy, while also
exhibiting strong generalization to novel categories in small-data regimes.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0888 - Reinforcement-Guided Synthetic Data Generation for Privacy-Sensitive Identity Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Xuemei, Du, Jiawei, Wei, Hui, Chen, Jun, Zhou, Joey Tianyi, Wang, Zheng

