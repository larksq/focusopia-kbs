# Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements
- OpenReview: https://openreview.net/forum?id=MWtXs60n38
- PDF URL: https://openreview.net/pdf/ac377cc6073c1c40cf6a0c207ce069d3cc23f196.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0039__MWtXs60n38__implicit-4d-gaussian-splatting-for-fast-motion-with-large-inter-frame-displacements.pdf
- Local PDF status: existing (5133556 bytes)
- Venue: ICLR 2026 Poster
- Primary area: applications to computer vision, audio, language, and other modalities
- Authors: Seung-gyeom Kim, Areum Kim, Yongjae Yoo, Sukmin Yun
- Keywords: 4D Gaussian splatting, 4D reconstruction, Dynamic rendering

## TLDR
No TLDR provided.

## Abstract
Recent 4D Gaussian Splatting (4DGS) methods often fail under fast motion with large inter-frame displacements, where Gaussian attributes are poorly learned during training, and fast-moving objects are often lost from the reconstruction. In this work, we introduce Spatiotemporal Position Implicit Network for 4DGS, coined SPIN-4DGS, which learns Gaussian attributes from explicitly collected spatiotemporal positions rather than modeling temporal displacements, thereby enabling more faithful splatting under fast motions with large inter-frame displacements. To avoid the heavy memory overhead of explicitly optimizing attributes across all spatiotemporal positions, we instead predict them with a lightweight feed-forward network trained under a rasterization-based reconstruction loss. Consequently, SPIN-4DGS learns shared representations across Gaussians, effectively capturing spatiotemporal consistency and enabling stable high-quality Gaussian splatting even under challenging motions. Across extensive experiments, SPIN-4DGS consistently achieves higher fidelity under large displacements, with clear improvements in PSNR and SSIM on challenging sports scenes from the CMU Panoptic dataset. For example, SPIN-4DGS notably outperforms the strongest baseline, D3DGS, by achieving +1.83 higher PSNR on the Basketball scene.
