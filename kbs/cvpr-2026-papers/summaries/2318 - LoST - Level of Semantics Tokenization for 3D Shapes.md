---
doc_type: short
full_text: sources/2318 - LoST - Level of Semantics Tokenization for 3D Shapes.md
---

# 2318. LoST: Level of Semantics Tokenization for 3D Shapes

**Source type:** CVPR 2026 accepted paper
**Paper title:** LoST: Level of Semantics Tokenization for 3D Shapes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dutt_LoST_Level_of_Semantics_Tokenization_for_3D_Shapes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dutt_LoST_Level_of_Semantics_Tokenization_for_3D_Shapes_CVPR_2026_paper.pdf

## Abstract-backed summary

Tokenization is a fundamental technique in the generative modeling of various modalities. In
particular, it plays a critical role in autoregressive (AR) models, which have recently emerged as a
compelling option for 3D generation.However, optimal tokenization of 3D shapes remains an open
question. State-of-the-art (SOTA) methods primarily rely on geometric level-of-detail (LoD)
hierarchies, originally designed for rendering and compression. These spatial hierarchies are often
token-inefficient and lack semantic coherence for AR modeling. We propose Level-of-Semantics
Tokenization (LoST), which orders tokens by semantic salience, such that early prefixes decode into
complete, plausible shapes that possess principal semantics, while subsequent tokens refine
instance-specific geometric and semantic details. To train LoST, we introduce Relational
Inter-Distance Alignment (RIDA), a novel 3D semantic alignment loss, inspired by relational
knowledge distillation, that aligns the relational structure of the 3D shape latent space with that
of the semantic DINO feature space. Experiments show that LoST achieves SOTA reconstruction,
surpassing previous LoD-based 3D shape tokenizers by large margins on both geometric and semantic
reconstruction metrics. Moreover, LoST achieves efficient, high-quality AR 3D generation and enables
downstream tasks like semantic retrieval, while using only 0.1%-10% of the tokens needed by prior 3D
AR models. Code is available via the project website at https://lost3d.github.io/

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]

## Source note

- [[sources/2318 - LoST - Level of Semantics Tokenization for 3D Shapes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dutt, Niladri Shekhar, Shi, Zifan, Guerrero, Paul, Huang, Chun-Hao Paul, Ceylan, Duygu, Mitra, Niloy J., Chen, Xuelin

