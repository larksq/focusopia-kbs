---
doc_type: short
full_text: sources/2069 - ProjFlow - Projection Sampling with Flow Matching for Zero-Shot Exact Spatial Motion Control.md
---

# 2069. ProjFlow: Projection Sampling with Flow Matching for Zero-Shot Exact Spatial Motion Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** ProjFlow: Projection Sampling with Flow Matching for Zero-Shot Exact Spatial Motion Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Watanabe_ProjFlow_Projection_Sampling_with_Flow_Matching_for_Zero-Shot_Exact_Spatial_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Watanabe_ProjFlow_Projection_Sampling_with_Flow_Matching_for_Zero-Shot_Exact_Spatial_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating human motion with precise spatial control is a challenging problem. Existing approaches
often require task-specific training or slow optimization, and enforcing hard constraints frequently
disrupts motion naturalness. Building on the observation that many animation tasks can be formulated
as a linear inverse problem, we introduce ProjFlow, a training-free sampler that achieves zero-shot,
exact satisfaction of linear spatial constraints while preserving motion realism. Our key advance is
a novel kinematics-aware metric that encodes skeletal topology. This metric allows the sampler to
enforce hard constraints by distributing corrections coherently across the entire skeleton, avoiding
the unnatural artifacts of naive projection. Furthermore, for sparse inputs, such as filling in long
gaps between a few keyframes, we introduce a time-varying formulation using pseudo-observations that
fade during sampling. Extensive experiments on representative applications, motion inpainting, and
2D-to-3D lifting, demonstrate that ProjFlow achieves exact constraint satisfaction and matches or
improves realism over zero-shot baselines, while remaining competitive with training-based
controllers.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/2069 - ProjFlow - Projection Sampling with Flow Matching for Zero-Shot Exact Spatial Motion Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Watanabe, Akihisa, Yu, Qing, Simo-Serra, Edgar, Fujiwara, Kent

