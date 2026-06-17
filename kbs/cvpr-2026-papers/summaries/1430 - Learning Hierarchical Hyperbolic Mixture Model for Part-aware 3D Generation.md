---
doc_type: short
full_text: sources/1430 - Learning Hierarchical Hyperbolic Mixture Model for Part-aware 3D Generation.md
---

# 1430. Learning Hierarchical Hyperbolic Mixture Model for Part-aware 3D Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Hierarchical Hyperbolic Mixture Model for Part-aware 3D Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Learning_Hierarchical_Hyperbolic_Mixture_Model_for_Part-aware_3D_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Learning_Hierarchical_Hyperbolic_Mixture_Model_for_Part-aware_3D_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

3D shape generation has become increasingly important for graphics and vision applications. Current
part-aware 3D generation usually overlooks hierarchical part relations or inefficiently encodes
multi-level semantics in Euclidean space. Thus we propose a novel framework for hierarchical and
efficient part-aware 3D generation in hyperbolic space. Our contributions are three-fold: (1)
Hierarchical Hyperbolic Mixture Model (H^2MM): We propose part-aware semantic representation of
objects within a hyperbolic manifold, providing a high-fidelity hierarchical part-aware
representation of object details and semantics. (2) Hyperbolic Semantically Consistent Diffusion
Model: We design the geodesic diffusion process that preserves the hierarchical and semantic
structure of H^ 2 MM, and progressively generates semantics from conditions and generates object
under their joint guidance. We use an adaptive tree-structured neural network to loosen the
constraint of jointly generating nodes and edges in previous hyperbolic diffusion. (3) Hyperbolic
Diffusion Model Solver: We leverage higher-order Riemannian gradient on hyperbolic manifolds for
designing a fast dedicated high-order solver for diffusion ODEs with the convergence order
guarantee. Extensive experiments demonstrate that our method achieves superior quality and
efficiency.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/1430 - Learning Hierarchical Hyperbolic Mixture Model for Part-aware 3D Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Qitong, Feng, Mingtao, Wu, Zijie, Zhu, Huixin, Dong, Weisheng, Wang, Yaonan, Mian, Ajmal

