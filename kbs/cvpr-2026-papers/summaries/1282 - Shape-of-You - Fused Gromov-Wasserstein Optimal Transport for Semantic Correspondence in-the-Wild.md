---
doc_type: short
full_text: sources/1282 - Shape-of-You - Fused Gromov-Wasserstein Optimal Transport for Semantic Correspondence in-the-Wild.md
---

# 1282. Shape-of-You: Fused Gromov-Wasserstein Optimal Transport for Semantic Correspondence in-the-Wild

**Source type:** CVPR 2026 accepted paper
**Paper title:** Shape-of-You: Fused Gromov-Wasserstein Optimal Transport for Semantic Correspondence in-the-Wild
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Im_Shape-of-You_Fused_Gromov-Wasserstein_Optimal_Transport_for_Semantic_Correspondence_in-the-Wild_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Im_Shape-of-You_Fused_Gromov-Wasserstein_Optimal_Transport_for_Semantic_Correspondence_in-the-Wild_CVPR_2026_paper.pdf

## Abstract-backed summary

Semantic correspondence is essential for handling diverse in-the-wild images lacking explicit
correspondence annotations. While recent 2D foundation models offer powerful features, adapting them
for unsupervised learning via nearest-neighbor pseudo-labels has key limitations: it operates
locally, ignoring structural relationships, and consequently its reliance on 2D appearance fails to
resolve geometric ambiguities arising from symmetries or repetitive features. In this work, we
address this by reformulating pseudo-label generation as a Fused Gromov-Wasserstein (FGW) problem,
which jointly optimizes inter-feature similarity and intra-structural consistency. Our framework,
Shape-of-You (SoY), leverages a 3D foundation model to define this intra-structure in the geometric
space, resolving abovementioned ambiguity. However, since FGW is a computationally prohibitive
quadratic problem, we approximate it through anchor-based linearization. The resulting probabilistic
transport plan provides a structurally consistent but noisy supervisory signal. Thus, we introduce a
soft-target loss dynamically blending guidance from this plan with network predictions to build a
learning framework robust to this noise. SoY achieves state-of-the-art performance on SPair-71k and
AP-10k datasets, establishing a new benchmark in semantic correspondence without explicit geometric
annotations. Code is available at Shape-of-You.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/1282 - Shape-of-You - Fused Gromov-Wasserstein Optimal Transport for Semantic Correspondence in-the-Wild]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Im, Jiin, Liu, Sisung, Hong, Je Hyeong

