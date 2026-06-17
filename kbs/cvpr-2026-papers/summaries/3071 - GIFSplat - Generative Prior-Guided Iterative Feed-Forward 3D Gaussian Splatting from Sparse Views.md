---
doc_type: short
full_text: sources/3071 - GIFSplat - Generative Prior-Guided Iterative Feed-Forward 3D Gaussian Splatting from Sparse Views.md
---

# 3071. GIFSplat: Generative Prior-Guided Iterative Feed-Forward 3D Gaussian Splatting from Sparse Views

**Source type:** CVPR 2026 accepted paper
**Paper title:** GIFSplat: Generative Prior-Guided Iterative Feed-Forward 3D Gaussian Splatting from Sparse Views
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_GIFSplat_Generative_Prior-Guided_Iterative_Feed-Forward_3D_Gaussian_Splatting_from_Sparse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_GIFSplat_Generative_Prior-Guided_Iterative_Feed-Forward_3D_Gaussian_Splatting_from_Sparse_CVPR_2026_paper.pdf

## Abstract-backed summary

Feed-forward 3D reconstruction offers substantial runtime advantages over per-scene optimization,
which remains slow at inference and often fragile under sparse views. However, existing feed-forward
methods still have potential for further performance gains, especially for out-of-domain data, and
struggle to retain second-level inference time once a generative prior is introduced. These
limitations stem from the one-shot prediction paradigm in existing feed-forward pipeline: models are
strictly bounded by capacity, lack inference-time refinement, and are ill-suited for continuously
injecting generative priors. We introduce GIFSplat, a purely feed-forward iterative refinement
framework for 3D Gaussian Splatting from sparse unposed views. A small number of forward-only
residual updates progressively refine current 3D scene using rendering evidence, achieve favorable
balance between efficiency and quality. Furthermore, we distill a frozen diffusion prior into
Gaussian-level cues from enhanced novel renderings without gradient backpropagation or
ever-increasing view-set expansion, thereby enabling per-scene adaptation with generative prior
while preserving feed-forward efficiency. Across DL3DV, RealEstate10K, and DTU, GIFSplat
consistently outperforms state-of-the-art feed-forward baselines, improving PSNR by up to +2.1 dB,
and it maintains second-scale inference time without requiring camera poses or any test-time
gradient optimization. The project page can be found at:
https://terencepp.github.io/gifsplat-project-page/.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Source note

- [[sources/3071 - GIFSplat - Generative Prior-Guided Iterative Feed-Forward 3D Gaussian Splatting from Sparse Views]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Tianyu, Xiang, Wei, Han, Kang, Lu, Yu, Wu, Di, Liu, Gaowen, Kompella, Ramana Rao

