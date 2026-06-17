---
doc_type: short
full_text: sources/0358 - NanoSD - Edge Efficient Foundation Model for Real Time Image Restoration.md
---

# 0358. NanoSD: Edge Efficient Foundation Model for Real Time Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** NanoSD: Edge Efficient Foundation Model for Real Time Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sanyal_NanoSD_Edge_Efficient_Foundation_Model_for_Real_Time_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sanyal_NanoSD_Edge_Efficient_Foundation_Model_for_Real_Time_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

Latent diffusion models such as Stable Diffusion 1.5 offer strong generative priors that are highly
valuable for image restoration, yet their full pipelines remain too computationally heavy for
deployment on edge devices. Existing lightweight variants predominantly compress the denoising U-Net
or reduce the diffusion trajectory, which disrupts the underlying latent manifold and limits
generalization beyond a single task. We introduce NanoSD, a family of Pareto-optimal diffusion
foundation models distilled from Stable Diffusion 1.5 through network surgery, feature-wise
generative distillation, and structured architectural scaling jointly applied to the U-Net and the
VAE encoder-decoder. This full-pipeline co-design preserves the generative prior while producing
models that occupy distinct operating points along the accuracy-latency-size frontier (e.g.,
130M-315M parameters, achieving real-time inference down to 20ms on mobile-class NPUs). We show that
parameter reduction alone does not correlate with hardware efficiency, and we provide an analysis
revealing how architectural balance, feature routing, and latent-space preservation jointly shape
true on-device latency. When used as a drop-in backbone, NanoSD enables state-of-the-art performance
across image super-resolution, image deblurring, face restoration, and monocular depth estimation,
outperforming prior lightweight diffusion models in both perceptual quality and practical
deployability. NanoSD establishes a general-purpose diffusion foundation model family suitable for
real-time visual generation and restoration on edge devices.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0358 - NanoSD - Edge Efficient Foundation Model for Real Time Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sanyal, Subhajit, Miriyala, Srinivas Soumitri, Bankar, Akshay Janardan, Arveti, Manjunath, Vajrala, Sowmya, Pandith, Shreyas, Kodavanti, Sravanth, Ameta, Abhishek, Harshit, Harshit, Unde, Amit Satish

