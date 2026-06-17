---
doc_type: short
full_text: sources/0558 - Faster-GS - Analyzing and Improving Gaussian Splatting Optimization.md
---

# 0558. Faster-GS: Analyzing and Improving Gaussian Splatting Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Faster-GS: Analyzing and Improving Gaussian Splatting Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hahlbohm_Faster-GS_Analyzing_and_Improving_Gaussian_Splatting_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hahlbohm_Faster-GS_Analyzing_and_Improving_Gaussian_Splatting_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in 3D Gaussian Splatting (3DGS) have focused on accelerating optimization while
preserving reconstruction quality. However, many proposed methods entangle implementation-level
improvements with fundamental algorithmic modifications or trade performance for fidelity, leading
to a fragmented research landscape that complicates fair comparison. In this work, we consolidate
and evaluate the most effective and broadly applicable strategies from prior 3DGS research and
augment them with several novel optimizations. We further investigate underexplored aspects of the
framework, including numerical stability, Gaussian truncation, and gradient approximation. The
resulting system, Faster-GS, provides a rigorously optimized algorithm that we evaluate across a
comprehensive suite of benchmarks. Our experiments demonstrate that Faster-GS achieves up to 5x
faster training while maintaining visual quality, establishing a new cost-effective and resource
efficient baseline for 3DGS optimization. Furthermore, we demonstrate that optimizations can be
applied to 4D Gaussian reconstruction, leading to efficient non-rigid scene optimization. Source
code available at: https://github.com/nerficg-project/faster-gaussian-splatting

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0558 - Faster-GS - Analyzing and Improving Gaussian Splatting Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hahlbohm, Florian, Franke, Linus, Eisemann, Martin, Magnor, Marcus

