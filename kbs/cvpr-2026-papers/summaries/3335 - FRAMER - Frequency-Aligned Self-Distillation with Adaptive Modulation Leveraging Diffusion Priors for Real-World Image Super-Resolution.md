---
doc_type: short
full_text: sources/3335 - FRAMER - Frequency-Aligned Self-Distillation with Adaptive Modulation Leveraging Diffusion Priors for Real-World Image Super-Resolution.md
---

# 3335. FRAMER: Frequency-Aligned Self-Distillation with Adaptive Modulation Leveraging Diffusion Priors for Real-World Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** FRAMER: Frequency-Aligned Self-Distillation with Adaptive Modulation Leveraging Diffusion Priors for Real-World Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_FRAMER_Frequency-Aligned_Self-Distillation_with_Adaptive_Modulation_Leveraging_Diffusion_Priors_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_FRAMER_Frequency-Aligned_Self-Distillation_with_Adaptive_Modulation_Leveraging_Diffusion_Priors_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Real-image super-resolution (Real-ISR) seeks to recover HR images from LR inputs with mixed, unknown
degradations. While diffusion models surpass GANs in perceptual quality, they under-reconstruct
high-frequency (HF) details due to a low-frequency (LF) bias and a depth-wise "low-first,
high-later" hierarchy. We introduce FRAMER, a plug-and-play training scheme that exploits diffusion
priors without changing the backbone or inference. At each denoising step, the final-layer feature
map teaches all intermediate layers. Teacher and student feature maps are decomposed into LF/HF
bands via FFT masks to align supervision with the model's internal frequency hierarchy. For LF, an
Intra Contrastive Loss (IntraCL) stabilizes globally shared structure. For HF, an Inter Contrastive
Loss (InterCL) sharpens instance-specific details using random-layer and in-batch negatives. Two
adaptive modulators, Frequency-based Adaptive Weight (FAW) and Frequency-based Alignment Modulation
(FAM), reweight per-layer LF/HF signals and gate distillation by current similarity. Across U-Net
and DiT backbones (e.g., Stable Diffusion 2, 3), FRAMER consistently improves PSNR/SSIM and
perceptual metrics (LPIPS, NIQE, MANIQA, MUSIQ). Ablations validate the final-layer teacher and
random-layer negatives. The code and project page will be publicly released.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/3335 - FRAMER - Frequency-Aligned Self-Distillation with Adaptive Modulation Leveraging Diffusion Priors for Real-World Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Seungho, Sung, Jeahun, Oh, Jihyong

