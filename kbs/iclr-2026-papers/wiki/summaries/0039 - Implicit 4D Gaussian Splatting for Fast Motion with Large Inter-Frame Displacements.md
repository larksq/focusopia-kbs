---
doc_type: short
full_text: sources/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements.md
---

# Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements

## Overview
This paper presents **SPIN-4DGS** (Spatiotemporal Position Implicit Network for 4DGS), an approach for **4D Gaussian splatting** that is designed to handle **fast motion** and **large inter-frame displacements** more robustly than prior methods.

**Source links**
- OpenReview: https://openreview.net/forum?id=MWtXs60n38
- PDF: https://openreview.net/pdf/ac377cc6073c1c40cf6a0c207ce069d3cc23f196.pdf
- Local PDF: `var/topic-research/source-libs/iclr-2026-papers/pdfs/0039__MWtXs60n38__implicit-4d-gaussian-splatting-for-fast-motion-with-large-inter-frame-displacements.pdf`

## Main idea
Traditional 4DGS methods often struggle when objects move quickly between frames. In these cases, Gaussian attributes are hard to learn correctly, and moving objects may be lost from the reconstruction. SPIN-4DGS addresses this by learning Gaussian attributes from **explicitly collected spatiotemporal positions** instead of directly modeling temporal displacements.

Rather than storing and optimizing attributes for every spatiotemporal location, the method uses a **lightweight feed-forward network** to predict them. This reduces the memory burden of explicit optimization while still allowing the model to learn shared representations across Gaussians.

## Technical contribution
SPIN-4DGS combines:
- **Spatiotemporal position encoding** for 4D reconstruction
- An **implicit network** that predicts Gaussian attributes
- A **rasterization-based reconstruction loss** for training
- Shared representations that improve **spatiotemporal consistency**

This design is intended to preserve moving structures more faithfully under challenging motion patterns.

## Findings
Across experiments, the method shows stronger performance on scenes with large motion, especially on challenging sports sequences from the **CMU Panoptic dataset**. The paper reports improvements in both **PSNR** and **SSIM** over prior methods.

A highlighted result is that SPIN-4DGS outperforms the strongest baseline, **D3DGS**, by **+1.83 PSNR** on the Basketball scene.

## Why it matters
This work is relevant to [[concepts/4d-gaussian-splatting]], [[concepts/dynamic-rendering]], and [[concepts/spatiotemporal-representation]] because it focuses on making dynamic scene reconstruction more stable when temporal sampling is sparse relative to object motion.

## Key takeaways
- Fast motion can break standard 4DGS training and cause missing geometry.
- Predicting attributes from spatiotemporal positions is more robust than directly optimizing per-location values.
- A compact implicit network can reduce memory overhead while preserving quality.
- The approach is especially effective on sports scenes with large inter-frame motion.

## Metadata
- **Paper title:** Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements
- **Venue:** ICLR 2026 Poster
- **Authors:** Seung-gyeom Kim, Areum Kim, Yongjae Yoo, Sukmin Yun
- **Keywords:** 4D Gaussian splatting, 4D reconstruction, Dynamic rendering

## Related Concepts
- [[concepts/4d-reconstruction]]
- [[concepts/gaussian-splatting]]
- [[concepts/implicit-neural-representations]]
- [[concepts/loss-design]]
- [[concepts/physics-based-simulation]]
- [[concepts/temporal-disentanglement]]
