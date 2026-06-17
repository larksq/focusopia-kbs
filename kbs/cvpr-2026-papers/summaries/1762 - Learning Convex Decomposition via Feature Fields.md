---
doc_type: short
full_text: sources/1762 - Learning Convex Decomposition via Feature Fields.md
---

# 1762. Learning Convex Decomposition via Feature Fields

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Convex Decomposition via Feature Fields
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Learning_Convex_Decomposition_via_Feature_Fields_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Learning_Convex_Decomposition_via_Feature_Fields_CVPR_2026_paper.pdf

## Abstract-backed summary

This work proposes a new formulation to the long-standing problem of convex decomposition through
learning feature fields, enabling the first feed-forward model for open-world learning of convex
decomposition. Our method produces high-quality decompositions of 3D shapes into a union of convex
bodies, which are essential to accelerate collision detection in physical simulation, amongst many
other applications.The key insight is to adopt a feature learning approach and learn a continuous
feature field that can later be clustered to yield a good convex decomposition via our
self-supervised, purely-geometric objective derived from the classical definition of convexity.Our
formulation can be used for single shape optimization, but more importantly, feature prediction
unlocks scalable, self-supervised learning on large datasets resulting in the first learned
open-world for convex decomposition.Experiments show that our decompositions are higher-quality than
alternatives and generalize across open-world objects as well as across representations to meshes,
CAD models, and even Gaussian splats.

## Key concepts

- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/1762 - Learning Convex Decomposition via Feature Fields]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yuezhi, Huang, Qixing, Uy, Mikaela Angelina, Sharp, Nicholas

