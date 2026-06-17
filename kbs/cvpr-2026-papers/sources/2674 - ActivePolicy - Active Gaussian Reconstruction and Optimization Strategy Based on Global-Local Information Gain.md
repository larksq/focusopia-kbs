---
doc_type: source
venue: CVPR 2026
paper_index: 2674
---

# 2674. ActivePolicy: Active Gaussian Reconstruction and Optimization Strategy Based on Global-Local Information Gain

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_ActivePolicy_Active_Gaussian_Reconstruction_and_Optimization_Strategy_Based_on_Global-Local_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_ActivePolicy_Active_Gaussian_Reconstruction_and_Optimization_Strategy_Based_on_Global-Local_CVPR_2026_paper.pdf
- Authors: Li, Yingzhao, Liu, Yanjie, Zhao, Lijun
- Local PDF: not downloaded

## Linked summary

- [[summaries/2674 - ActivePolicy - Active Gaussian Reconstruction and Optimization Strategy Based on Global-Local Information Gain]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Active 3D Gaussian reconstruction achieves superior completeness and rendering quality by
intelligently selecting viewpoints. However, existing methods suffer from two critical limitations:
information gain metrics that prioritize geometric coverage while ignoring rendering quality, and
overfitting to sparse view configurations that degrades novel view synthesis. We introduce
ActivePolicy, a novel framework addressing both challenges through principled NBV selection and
regularization. We propose GL-Graph, a graph-theoretic strategy that unifies geometric consistency,
rendering quality, and observation redundancy into a single stability criterion. To counteract
overfitting, we introduce 4D-Reg, which identifies floaters through manifold discrepancies among
three depth types (R-Depth, alpha-Depth, C-Depth) and suppresses them via adaptive dropout.
Extensive experiments demonstrate state-of-the-art reconstruction completeness and rendering
fidelity on standard benchmarks.

