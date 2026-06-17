---
doc_type: short
full_text: sources/2662 - HiFi-BRep - High-Fidelity Latent Representation for Robust B-Rep Generation.md
---

# 2662. HiFi-BRep: High-Fidelity Latent Representation for Robust B-Rep Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** HiFi-BRep: High-Fidelity Latent Representation for Robust B-Rep Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hou_HiFi-BRep_High-Fidelity_Latent_Representation_for_Robust_B-Rep_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hou_HiFi-BRep_High-Fidelity_Latent_Representation_for_Robust_B-Rep_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Boundary representation (B-Rep) generation is a fundamental task in computer-aided design, yet the
direct synthesis of high-fidelity and structurally valid B-Reps remains a major challenge. Existing
deep generative methods suffer from two forms of brittleness: representation brittleness, caused by
padding noise and feature contamination in the latent space, and generation brittleness, stemming
from sequential error propagation and a train-inference mismatch due to non-differentiable validity
enforcement. We propose HiFi-BRep, a novel framework that addresses these limitations through two
synergistic contributions. First, a topology-aware encoder constructs a high-fidelity latent
representation by eliminating padding via learnable queries and preventing feature contamination
with topology-guided attention. Second, a single-stage decoder jointly predicts geometry and
topology in parallel, embedding core manifold constraints as a differentiable learning objective.
This design ensures mutual guidance between geometry and topology while avoiding cascaded errors.
Extensive experiments show that HiFi-BRep significantly outperforms state-of-the-art methods in both
structural validity and geometric fidelity, providing a robust solution for high-quality B-Rep
synthesis. Code and models are publicly available at https://github.com/1nnoh/HiFi-BRep.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/cad-modeling|CAD Modeling]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2662 - HiFi-BRep - High-Fidelity Latent Representation for Robust B-Rep Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hou, Junhao, Luo, Chenqi, Wang, Pufan, Lu, Jiaying, Liu, Yusheng, Qin, Feiwei, Fang, Meie, Zhou, Kun

