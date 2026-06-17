---
doc_type: short
full_text: sources/1080 - U4D - Uncertainty-Aware 4D World Modeling from LiDAR Sequences.md
---

# 1080. U4D: Uncertainty-Aware 4D World Modeling from LiDAR Sequences

**Source type:** CVPR 2026 accepted paper
**Paper title:** U4D: Uncertainty-Aware 4D World Modeling from LiDAR Sequences
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_U4D_Uncertainty-Aware_4D_World_Modeling_from_LiDAR_Sequences_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_U4D_Uncertainty-Aware_4D_World_Modeling_from_LiDAR_Sequences_CVPR_2026_paper.pdf

## Abstract-backed summary

Modeling dynamic 3D environments from LiDAR sequences is central to building reliable 4D worlds for
autonomous driving and embodied AI. Existing generative frameworks, however, often treat all spatial
regions uniformly, overlooking the varying uncertainty across real-world scenes. This uniform
generation leads to artifacts in complex or ambiguous regions, limiting realism and temporal
stability. In this work, we present **U4D**, an uncertainty-aware framework for 4D LiDAR world
modeling. Our approach first estimates spatial uncertainty maps from a pretrained segmentation model
to localize semantically challenging regions. It then performs generation in a "hard-to-easy" manner
through two sequential stages: (1) *uncertainty-region modeling*, which reconstructs high-entropy
regions with fine geometric fidelity, and (2) *uncertainty-conditioned completion*, which
synthesizes the remaining areas under learned structural priors. To further ensure temporal
coherence, U4D incorporates a mixture of spatio-temporal (MoST) block that adaptively fuses spatial
and temporal representations during diffusion. Extensive experiments show that U4D produces
geometrically faithful and temporally consistent LiDAR sequences, advancing the reliability of 4D
world modeling for autonomous perception and simulation.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1080 - U4D - Uncertainty-Aware 4D World Modeling from LiDAR Sequences]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Xiang, Liang, Alan, Liu, Youquan, Li, Linfeng, Kong, Lingdong, Liu, Ziwei, Liu, Qingshan

