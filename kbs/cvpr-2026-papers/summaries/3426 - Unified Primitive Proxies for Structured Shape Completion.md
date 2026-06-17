---
doc_type: short
full_text: sources/3426 - Unified Primitive Proxies for Structured Shape Completion.md
---

# 3426. Unified Primitive Proxies for Structured Shape Completion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unified Primitive Proxies for Structured Shape Completion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Unified_Primitive_Proxies_for_Structured_Shape_Completion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Unified_Primitive_Proxies_for_Structured_Shape_Completion_CVPR_2026_paper.pdf

## Abstract-backed summary

Structured shape completion recovers missing geometry as primitives rather than as unstructured
points, which enables primitive-based surface reconstruction. Instead of following the prevailing
cascade, we rethink how primitives and points should interact, and find it more effective to decode
primitives in a dedicated pathway that attends to shared shape features. Following this principle,
we present UniCo, which in a single feed-forward pass predicts a set of primitives with complete
geometry, semantics, and inlier membership. To drive this unified representation, we introduce
primitive proxies, learnable queries that are contextualized to produce assembly-ready outputs. To
ensure consistent optimization, our training strategy couples primitives and points with online
target updates. Across synthetic and real-world benchmarks with four independent assembly solvers,
UniCo consistently outperforms recent baselines, lowering Chamfer distance by up to 50% and
improving normal consistency by up to 7%. These results establish an attractive recipe for
structured 3D understanding from incomplete data. Project page: https://unico-completion.github.io.

## Key concepts

- [[concepts/point-cloud-completion|Point Cloud Completion]]

## Source note

- [[sources/3426 - Unified Primitive Proxies for Structured Shape Completion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zhaiyu, Wang, Yuqing, Zhu, Xiao Xiang

