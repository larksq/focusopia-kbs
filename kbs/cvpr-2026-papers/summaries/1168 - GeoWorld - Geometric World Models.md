---
doc_type: short
full_text: sources/1168 - GeoWorld - Geometric World Models.md
---

# 1168. GeoWorld: Geometric World Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoWorld: Geometric World Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_GeoWorld_Geometric_World_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_GeoWorld_Geometric_World_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Energy-based predictive world models provide a powerful approach for multi-step visual planning by
reasoning over latent energy landscapes rather than generating pixels. However, existing approaches
face two major challenges: (i) their latent representations are typically learned in Euclidean
space, neglecting the underlying geometric and hierarchical structure among states, and (ii) they
struggle with long-horizon prediction, which leads to rapid degradation across extended rollouts. To
address these challenges, we introduce GeoWorld, a geometric world model that preserves geometric
structure and hierarchical relations through a Hyperbolic JEPA, which maps latent representations
from Euclidean space onto hyperbolic manifolds. We further introduce Geometric Reinforcement
Learning for energy-based optimization, enabling stable multi-step planning in hyperbolic latent
space. Extensive experiments on CrossTask and COIN demonstrate around 3% SR improvement in 3-step
planning and 2% SR improvement in 4-step planning compared to the state-of-the-art V-JEPA-2.

## Key concepts

- [[concepts/world-models|World Models]]

## Source note

- [[sources/1168 - GeoWorld - Geometric World Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zeyu, Li, Danning, Reid, Ian, Hartley, Richard

