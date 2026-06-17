---
doc_type: short
full_text: sources/1691 - Hyperbolic Prototype Learning with Uncertainty-Aware Consistency for Continual Test-Time Segmentation.md
---

# 1691. Hyperbolic Prototype Learning with Uncertainty-Aware Consistency for Continual Test-Time Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hyperbolic Prototype Learning with Uncertainty-Aware Consistency for Continual Test-Time Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gole_Hyperbolic_Prototype_Learning_with_Uncertainty-Aware_Consistency_for_Continual_Test-Time_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gole_Hyperbolic_Prototype_Learning_with_Uncertainty-Aware_Consistency_for_Continual_Test-Time_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Continual Test-Time Adaptation (CTTA) for semantic segmentation is vital for deploying vision models
in dynamic environments with persistent domain shifts. Existing methods often degrade over time as
self-supervised updates amplify early prediction errors. We attribute this fragility to a geometric
limitation: Euclidean feature spaces, with polynomial volume growth, lead to distorted semantic
representations and crowded, unstable decision boundaries. We propose HyperProtoSeg, a hyperbolic
prototypical segmentation network that learns geometrically optimal class prototypes in the Poincare
ball. Leveraging the exponential expansion of hyperbolic space, it enforces large and uniform
inter-class margins with low distortion, yielding well separated and curvature-stable embeddings.
For robust online adaptation, we introduce Hyperbolic Boundary Consistency Adaptation (HBCA), which
partitions pixels by cross-view consistency into confident "core" and uncertain "boundary" sets.
HBCA applies geodesic distance minimization for confident regions and a novel Hyperbolic Directional
Consistency Loss for uncertain ones, preventing error amplification. Experiments on challenging
synthetic- to-real benchmarks (Cityscapes - ACDC, IDD - IDD-AW, SHIFT) show that HyperProtoSeg +
HBCA achieves an average improvement of (1.94%,4.02%,1.24%) over state-of-the-art CTTA methods under
severe structural shifts.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/1691 - Hyperbolic Prototype Learning with Uncertainty-Aware Consistency for Continual Test-Time Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gole, Siddhant, Pal, Akash, More, Amit, Bhat, S Divakar, Chaudhuri, Subhasis, Banerjee, Biplab

