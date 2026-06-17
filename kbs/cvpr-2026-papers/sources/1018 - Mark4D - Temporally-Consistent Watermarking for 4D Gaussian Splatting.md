---
doc_type: source
venue: CVPR 2026
paper_index: 1018
---

# 1018. Mark4D: Temporally-Consistent Watermarking for 4D Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Mark4D_Temporally-Consistent_Watermarking_for_4D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Mark4D_Temporally-Consistent_Watermarking_for_4D_Gaussian_Splatting_CVPR_2026_paper.pdf
- Authors: Lee, Jaejin, Jeong, Minjae, Park, Joonhyuk, Hwang, Yechan, Baek, Seunghun, Kim, Won Hwa
- Local PDF: not downloaded

## Linked summary

- [[summaries/1018 - Mark4D - Temporally-Consistent Watermarking for 4D Gaussian Splatting]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/watermarking|Watermarking]]

## Abstract

Embedding invisible and temporally consistent watermarks into dynamic 4D Gaussian Splatting (4DGS)
models poses unique challenges due to continuous spatio-temporal deformation of Gaussians and
diverse motion dynamics. Existing 3DGS watermarking methods, which directly fine-tune parameters
within Gaussian splats, fail to preserve geometric fidelity and temporal coherence when extended to
4D settings. In this regime, we propose Mark4D, a temporally consistent watermarking technique that
achieves robust, imperceptible, and motion-aware watermark embedding for 4DGS. Mark4D comprises 1) a
decoder for watermark recovery in the latent video-text space for robustness against pixel-level
distortions, 2) trajectory-aligned offsets that embed watermark signals along Gaussian motion paths
to preserve geometry, and 3) a motion-adaptive loss weighting strategy that balances supervision
across frames with varying motion intensities. Extensive experiments on synthetic and real-world
dynamic scene datasets demonstrate the effectiveness of our method, establishing a foundation for
secure and reliable protection of dynamic 4D scene assets.

