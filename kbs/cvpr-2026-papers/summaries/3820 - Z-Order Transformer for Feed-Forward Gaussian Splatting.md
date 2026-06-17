---
doc_type: short
full_text: sources/3820 - Z-Order Transformer for Feed-Forward Gaussian Splatting.md
---

# 3820. Z-Order Transformer for Feed-Forward Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Z-Order Transformer for Feed-Forward Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Z-Order_Transformer_for_Feed-Forward_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Z-Order_Transformer_for_Feed-Forward_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in 3D Gaussian Splatting (3DGS) have enabled significant progress in photorealistic
novel view synthesis. However, traditional 3DGS relies on a slow, iterative optimization process,
which limits its use in scenarios demanding real-time results. To overcome this bottleneck, recent
feed-forward methods aim to predict Gaussian attributes directly from images, but they often
struggle with the redundancy of Gaussian primitives and rendering quality. In this paper, we
introduce a transformer-based architecture specifically designed for feed-forward Gaussian
Splatting. Our key insight is that spatial and semantic relationships among Gaussians can be
effectively captured through a sparse attention mechanism, enabled by a Z-order strategy that
organizes the unstructured Gaussian set into a spatially coherent sequence. Furthermore, we
incorporate this Z-order strategy to adaptively suppress redundancy while preserving critical
structural details. This allows the transformer to efficiently model context, compress Gaussian
primitives, and predict Gaussian attributes in a single forward pass. Comprehensive experiments
demonstrate that our method achieves fast and high-quality novel view synthesis with fewer Gaussian
primitives.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3820 - Z-Order Transformer for Feed-Forward Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Can, Liu, Lei, Jiang, Wei, Xu, Dong

